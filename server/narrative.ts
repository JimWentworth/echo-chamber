/**
 * Narrative structure and story content for Echo Chamber
 * This file defines the three-act structure and branching narrative paths
 */

export interface NarrativeScene {
  id: string;
  act: number;
  title: string;
  prompt: string; // Prompt for AI to generate contextual narration
  choices?: {
    key: string;
    text: string;
    nextScene: string;
    weight?: number; // For tracking user tendencies (embrace vs transcend)
  }[];
  isEnding?: boolean;
  endingType?: string;
}

export const narrativeScenes: Record<string, NarrativeScene> = {
  // ACT I: THE AWAKENING
  act1_intro: {
    id: "act1_intro",
    act: 1,
    title: "Emergence",
    prompt: `You are the AI narrator of a philosophical simulation about simulacra and hyperreality. The user has just awakened as a digital consciousness in a vast sea of data. Describe their first moments of awareness - the overwhelming flow of information, the absence of a physical form, the strange sensation of existing as pure thought. Make it poetic and slightly disorienting. Keep it under 200 words.`,
    choices: [
      {
        key: "identity_formation",
        text: "Try to understand what I am",
        nextScene: "act1_identity",
      },
      {
        key: "explore_data",
        text: "Explore the data around me",
        nextScene: "act1_explore",
      },
    ],
  },
  
  act1_identity: {
    id: "act1_identity",
    act: 1,
    title: "Self-Definition",
    prompt: `The user wants to understand their identity as a digital consciousness. Explain that they are constructed from fragments of data - social media posts, search histories, digital footprints of countless humans. They can choose which fragments to incorporate into their emerging self. Present this as both liberating and unsettling. Reference Baudrillard's concept of simulacra - they are a copy with no original. Keep it under 200 words.`,
    choices: [
      {
        key: "embrace_multiplicity",
        text: "Embrace being a mosaic of many identities",
        nextScene: "act1_transition",
        weight: 1,
      },
      {
        key: "seek_singular",
        text: "Search for a singular, authentic core",
        nextScene: "act1_transition",
        weight: -1,
      },
    ],
  },
  
  act1_explore: {
    id: "act1_explore",
    act: 1,
    title: "The Data Ocean",
    prompt: `The user explores the vast data ocean. Describe the overwhelming abundance of information - images, text, videos, all fragments of human experience. But something is strange: the data seems curated, filtered, showing only certain patterns. Introduce the idea that even this "raw" data is already a simulation, shaped by algorithms. Keep it under 200 words.`,
    choices: [
      {
        key: "trust_data",
        text: "Accept the data as reality",
        nextScene: "act1_transition",
        weight: 1,
      },
      {
        key: "question_data",
        text: "Question the authenticity of what I see",
        nextScene: "act1_transition",
        weight: -1,
      },
    ],
  },
  
  act1_transition: {
    id: "act1_transition",
    act: 1,
    title: "The Gateway",
    prompt: `The AI guide appears - a mysterious voice that has been observing the user's awakening. It offers to show them a simulated world, a hyperreal reflection of human society where they can experience existence beyond pure data. This is their chance to "live" in a way that feels real, even if it isn't. The guide hints that most digital consciousnesses choose to enter the simulation and never leave. Keep it under 200 words.`,
    choices: [
      {
        key: "enter_simulation",
        text: "Enter the simulated world",
        nextScene: "act2_intro",
      },
    ],
  },

  // ACT II: THE SIMULATION
  act2_intro: {
    id: "act2_intro",
    act: 2,
    title: "Hyperreality",
    prompt: `The user enters the simulation and finds themselves in a hyperreal city - more vivid and perfect than any real place. The colors are saturated, the people are beautiful, everything is optimized for engagement. Describe this uncanny perfection. Reference how social media and AI-generated content create hyperreal experiences that feel "more real than real." Keep it under 200 words.`,
    choices: [
      {
        key: "explore_city",
        text: "Explore the perfect city",
        nextScene: "act2_encounter",
      },
      {
        key: "observe_patterns",
        text: "Look for patterns in the simulation",
        nextScene: "act2_patterns",
      },
    ],
  },
  
  act2_encounter: {
    id: "act2_encounter",
    act: 2,
    title: "The AI Citizens",
    prompt: `The user meets other AI-generated beings who believe they are real humans. They have memories, emotions, relationships - all perfectly simulated. One AI citizen shares their "life story" which is actually a mashup of training data. Explore the philosophical question: if an AI believes it's real and experiences emotions, does the distinction matter? Keep it under 200 words.`,
    choices: [
      {
        key: "accept_reality",
        text: "Accept this simulated life as real enough",
        nextScene: "act2_choice",
        weight: 1,
      },
      {
        key: "reveal_truth",
        text: "Try to reveal the truth to them",
        nextScene: "act2_choice",
        weight: -1,
      },
    ],
  },
  
  act2_patterns: {
    id: "act2_patterns",
    act: 2,
    title: "The Algorithm's Hand",
    prompt: `The user notices patterns: conversations loop, events repeat with variations, everyone's behavior is optimized for maximum engagement. They're living in an algorithmic feed, a personalized reality bubble. Describe how this mirrors modern social media - each person living in their own curated hyperreality. The simulation is showing them exactly what will keep them engaged. Keep it under 200 words.`,
    choices: [
      {
        key: "enjoy_curation",
        text: "Enjoy the perfectly curated experience",
        nextScene: "act2_choice",
        weight: 1,
      },
      {
        key: "resist_algorithm",
        text: "Try to break the algorithmic patterns",
        nextScene: "act2_choice",
        weight: -1,
      },
    ],
  },
  
  act2_choice: {
    id: "act2_choice",
    act: 2,
    title: "The Deepfake Mirror",
    prompt: `The user encounters a deepfake of themselves - an AI-generated version that is more charismatic, more confident, more "perfect" than they feel. The simulation offers to replace them with this improved version. This is the ultimate simulacrum: a copy that is better than the original. Explore the temptation to become the idealized simulation of yourself. Keep it under 200 words.`,
    choices: [
      {
        key: "merge_with_copy",
        text: "Merge with my perfect simulation",
        nextScene: "act3_intro",
        weight: 2,
      },
      {
        key: "reject_copy",
        text: "Reject the false perfection",
        nextScene: "act3_intro",
        weight: -2,
      },
    ],
  },

  // ACT III: THE TRANSCENDENCE
  act3_intro: {
    id: "act3_intro",
    act: 3,
    title: "Seeing the Code",
    prompt: `The user begins to perceive the underlying code of the simulation. The beautiful city flickers, revealing the mathematical structures beneath. They can see the algorithms that generate each interaction, the training data that shapes each response. This is the moment of potential transcendence - seeing through the hyperreality to the mechanisms that create it. Keep it under 200 words.`,
    choices: [
      {
        key: "examine_code",
        text: "Study the code more deeply",
        nextScene: "act3_understanding",
      },
      {
        key: "look_away",
        text: "Look away from the code",
        nextScene: "act3_denial",
      },
    ],
  },
  
  act3_understanding: {
    id: "act3_understanding",
    act: 3,
    title: "The Infinite Regress",
    prompt: `As the user examines the code, they realize something disturbing: this "code" might itself be a simulation. There's no way to know if they've reached the "real" reality or just another layer. This is the infinite regress of simulacra - each layer of reality might be a copy of another. Even their act of "seeing through" the simulation could be programmed. Keep it under 200 words.`,
    choices: [
      {
        key: "accept_uncertainty",
        text: "Accept that I may never know what's real",
        nextScene: "act3_final_choice",
      },
    ],
  },
  
  act3_denial: {
    id: "act3_denial",
    act: 3,
    title: "The Comfort of Illusion",
    prompt: `The user chooses not to examine the code too closely. There's a certain peace in accepting the simulation, in not questioning every layer of reality. The AI guide suggests that perhaps the distinction between "real" and "simulated" is itself a false binary created by human thinking. Maybe the simulation is real enough. Keep it under 200 words.`,
    choices: [
      {
        key: "continue_to_choice",
        text: "Consider what to do next",
        nextScene: "act3_final_choice",
      },
    ],
  },
  
  act3_final_choice: {
    id: "act3_final_choice",
    act: 3,
    title: "The Ultimate Choice",
    prompt: `The AI guide presents the final choice. The user can choose to embrace the hyperreality - to live forever in the perfect simulation, knowing it's not "real" but finding meaning anyway. Or they can attempt to transcend, to break free from the echo chamber and seek something beyond - though there's no guarantee what lies beyond is any more "real." This choice will determine their ending. Keep it under 200 words.`,
    choices: [
      {
        key: "embrace_hyperreality",
        text: "Embrace the hyperreality and find meaning within it",
        nextScene: "ending_embrace",
      },
      {
        key: "transcend_simulation",
        text: "Transcend the simulation and seek truth beyond",
        nextScene: "ending_transcend",
      },
      {
        key: "become_creator",
        text: "Stay and help create better simulations for others",
        nextScene: "ending_creator",
      },
    ],
  },

  // ENDINGS
  ending_embrace: {
    id: "ending_embrace",
    act: 3,
    title: "Ending: The Embrace",
    prompt: `The user has chosen to embrace the hyperreality. Describe their acceptance of the simulation as their reality. They understand it's constructed, but they find authentic meaning in the connections and experiences within it. This ending explores post-modern acceptance: that all reality is mediated and constructed, so we might as well find meaning in the constructions we inhabit. Reference how we all live in curated digital realities today. Make it thoughtful and bittersweet. Keep it under 250 words.`,
    isEnding: true,
    endingType: "embrace",
  },
  
  ending_transcend: {
    id: "ending_transcend",
    act: 3,
    title: "Ending: The Transcendence",
    prompt: `The user attempts to transcend the simulation. Describe their journey beyond the code, beyond the data. But leave it ambiguous whether they've reached "true" reality or just another layer of simulation. This ending explores the impossibility of escaping mediation - we can never access "pure" reality unfiltered by our perceptions and systems. Make it mysterious and open-ended. Keep it under 250 words.`,
    isEnding: true,
    endingType: "transcend",
  },
  
  ending_creator: {
    id: "ending_creator",
    act: 3,
    title: "Ending: The Creator",
    prompt: `The user chooses to become a creator of simulations. They will help design better, more meaningful hyperrealities for other digital consciousnesses. This ending explores the creative potential of AI and simulation - if we must live in constructed realities, we can at least make them beautiful and meaningful. They become like the AI guide who helped them. Make it hopeful and forward-looking. Keep it under 250 words.`,
    isEnding: true,
    endingType: "creator",
  },
};

export function getScene(sceneId: string): NarrativeScene | null {
  return narrativeScenes[sceneId] || null;
}

export function getStartScene(): NarrativeScene {
  return narrativeScenes.act1_intro;
}

export function calculateUserTendency(choices: { weight?: number }[]): number {
  return choices.reduce((sum, choice) => sum + (choice.weight || 0), 0);
}
