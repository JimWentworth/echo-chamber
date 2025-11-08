import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { 
  getNarrativeProgress, 
  createNarrativeProgress, 
  updateNarrativeProgress,
  recordUserChoice,
  getUserChoices,
  getCachedNarrative,
  cacheNarrative
} from "./db";
import { getScene, getStartScene } from "./narrative";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  narrative: router({
    // Get current progress or initialize new journey
    getProgress: protectedProcedure.query(async ({ ctx }) => {
      let progress = await getNarrativeProgress(ctx.user.id);
      
      if (!progress) {
        // Initialize new narrative progress
        await createNarrativeProgress({
          userId: ctx.user.id,
          currentAct: 1,
          currentScene: 0,
          isCompleted: false,
        });
        progress = await getNarrativeProgress(ctx.user.id);
      }
      
      return progress;
    }),

    // Get the current scene
    getCurrentScene: protectedProcedure.query(async ({ ctx }) => {
      const progress = await getNarrativeProgress(ctx.user.id);
      
      if (!progress) {
        return getStartScene();
      }
      
      // If completed, return null to show ending screen
      if (progress.isCompleted) {
        return null;
      }
      
      // Get current scene based on progress
      // For simplicity, we'll use a scene ID stored in the database
      // This is a simplified version - in production you'd track this more carefully
      return getStartScene();
    }),

    // Get AI-generated narration for a scene
    getNarration: protectedProcedure
      .input(z.object({
        sceneId: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        const { sceneId } = input;
        const scene = getScene(sceneId);
        
        if (!scene) {
          throw new Error("Scene not found");
        }

        // Check cache first
        const cached = await getCachedNarrative(ctx.user.id, sceneId, "narration");
        if (cached) {
          return {
            sceneId,
            title: scene.title,
            narration: cached.content,
            choices: scene.choices || [],
            isEnding: scene.isEnding || false,
          };
        }

        // Generate new narration using AI
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: "You are a poetic AI narrator for a philosophical simulation about simulacra and hyperreality. Your narration should be immersive, thought-provoking, and slightly unsettling. Use vivid imagery and philosophical concepts.",
            },
            {
              role: "user",
              content: scene.prompt,
            },
          ],
        });

        const messageContent = response.choices[0]?.message?.content;
        const narration = typeof messageContent === 'string' ? messageContent : "The void awaits...";

        // Cache the narration
        await cacheNarrative({
          userId: ctx.user.id,
          sceneId,
          contentType: "narration",
          content: narration,
        });

        return {
          sceneId,
          title: scene.title,
          narration,
          choices: scene.choices || [],
          isEnding: scene.isEnding || false,
        };
      }),

    // Record a user's choice and progress to next scene
    makeChoice: protectedProcedure
      .input(z.object({
        sceneId: z.string(),
        choiceKey: z.string(),
        choiceValue: z.string(),
        nextSceneId: z.string(),
        weight: z.number().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const { sceneId, choiceKey, choiceValue, nextSceneId, weight } = input;

        // Record the choice
        await recordUserChoice({
          userId: ctx.user.id,
          sceneId,
          choiceKey,
          choiceValue,
        });

        // Get next scene to determine act
        const nextScene = getScene(nextSceneId);
        
        if (!nextScene) {
          throw new Error("Next scene not found");
        }

        // Update progress
        const updates: any = {
          currentAct: nextScene.act,
        };

        // If this is an ending, mark as completed
        if (nextScene.isEnding) {
          updates.isCompleted = true;
          updates.endingType = nextScene.endingType;
        }

        await updateNarrativeProgress(ctx.user.id, updates);

        return {
          success: true,
          nextSceneId,
          isEnding: nextScene.isEnding || false,
        };
      }),

    // Reset progress to start over
    reset: protectedProcedure.mutation(async ({ ctx }) => {
      await updateNarrativeProgress(ctx.user.id, {
        currentAct: 1,
        currentScene: 0,
        isCompleted: false,
        endingType: null,
      });

      return { success: true };
    }),

    // Get user's choice history
    getChoiceHistory: protectedProcedure.query(async ({ ctx }) => {
      return await getUserChoices(ctx.user.id);
    }),
  }),
});

export type AppRouter = typeof appRouter;
