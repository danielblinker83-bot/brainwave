import { GoogleGenerativeAI } from '@google/generative-ai';
import { Question, Subject, Difficulty } from '../types/quiz.types';
import { PreQuizLesson, MindMapData } from '../types/learning.types';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

class GeminiService {
  private model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

  async generateQuestions(
    subject: Subject,
    topic: string,
    difficulty: Difficulty,
    count: number = 1
  ): Promise<Question[]> {
    const difficultyDescriptions = {
      makkelijk: 'Makkelijk: Basis begrippen, reproductie van kennis',
      gemiddeld: 'Gemiddeld: Toepassing van kennis, begrip tonen',
      moeilijk: 'Moeilijk: Analyse en verband leggen tussen concepten',
      expert: 'Expert: Synthese, evaluatie en kritisch denken',
    };

    const prompt = `
Je bent een ervaren docent voor Nederlandse middelbare scholen (VMBO/HAVO/VWO).

Genereer ${count} uitdagende meerkeuzevra${count === 1 ? 'ag' : 'gen'} over het volgende onderwerp:
- Vak: ${subject}
- Onderwerp: ${topic}
- Moeilijkheidsgraad: ${difficultyDescriptions[difficulty]}
- Doelgroep: Nederlandse scholieren 12-18 jaar

BELANGRIJKE EISEN:
1. Vragen moeten helder en duidelijk zijn in correct Nederlands
2. Geef ALTIJD 4 antwoordopties (A, B, C, D)
3. Slechts 1 correct antwoord per vraag
4. Foute antwoorden moeten plausibel zijn (geen grappige of onzinnige opties)
5. Voeg een bondige uitleg toe (2-3 zinnen) waarom het antwoord correct is
6. Vragen moeten aansluiten bij Nederlandse lesmethoden en curriculum
7. Gebruik geen speciale karakters of emojis in de vraag of antwoorden

Format je antwoord als een GELDIG JSON ARRAY (GEEN markdown, GEEN backticks):
[
  {
    "question": "De vraag hier",
    "options": ["A: Eerste optie", "B: Tweede optie", "C: Derde optie", "D: Vierde optie"],
    "correctAnswer": "A: Eerste optie",
    "explanation": "Uitleg waarom dit correct is",
    "topic": "${topic}"
  }
]
`;

    try {
      const response = await this.model.generateContent(prompt);
      const text = response.response.text();

      // Clean the response
      let cleaned = text.trim();
      cleaned = cleaned.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      cleaned = cleaned.replace(/^[^[{]*/, '').replace(/[^}\]]*$/, '');

      const parsed = JSON.parse(cleaned);
      const questionsData = Array.isArray(parsed) ? parsed : [parsed];

      return questionsData.map((q: any, index: number) => ({
        id: `${subject}-${topic}-${Date.now()}-${index}`,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        topic: q.topic || topic,
        subject,
        difficulty,
      }));
    } catch (error) {
      console.error('Error generating questions:', error);
      throw new Error('Kon geen vragen genereren. Probeer het opnieuw.');
    }
  }

  async generatePreQuizLesson(subject: Subject): Promise<PreQuizLesson> {
    const prompt = `
Genereer een korte, boeiende les-dialoog tussen twee AI docenten voor Nederlandse scholieren (12-18 jaar).

Meester Thomas en Juf Sofia leggen een onderwerp uit in ${subject}.

EISEN:
1. Kies een specifiek, interessant onderwerp binnen ${subject}
2. Maak een dialoog van 8-12 regels (afwisselend Thomas en Sofia)
3. Begin met een vraag of leuke intro van Thomas
4. Sofia legt uit met voorbeelden uit het dagelijks leven
5. Thomas vat samen of stelt vervolgvraag
6. Eindig met "Nu gaan we dit testen met een quiz!"
7. Gebruik correct Nederlands, wees enthousiast maar niet kinderachtig

Format als GELDIG JSON (GEEN markdown, GEEN backticks):
{
  "topic": "Specifiek onderwerp titel",
  "dialogue": [
    {"speaker": "Thomas", "line": "...", "emotion": "excited"},
    {"speaker": "Sofia", "line": "...", "emotion": "explaining"}
  ],
  "keyPoints": ["Kernpunt 1", "Kernpunt 2", "Kernpunt 3"],
  "duration": 3
}
`;

    try {
      const response = await this.model.generateContent(prompt);
      const text = response.response.text();

      let cleaned = text.trim();
      cleaned = cleaned.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      cleaned = cleaned.replace(/^[^{]*/, '').replace(/[^}]*$/, '');

      const parsed = JSON.parse(cleaned);

      return {
        subject,
        topic: parsed.topic,
        dialogue: parsed.dialogue,
        keyPoints: parsed.keyPoints || [],
        duration: parsed.duration || 3,
      };
    } catch (error) {
      console.error('Error generating lesson:', error);
      throw new Error('Kon geen les genereren. Probeer het opnieuw.');
    }
  }

  async generateAudioOverview(text: string, subject: Subject): Promise<string> {
    const prompt = `
Je bent twee enthousiaste Nederlandse VWO studenten (Liam en Emma) die een podcast maken.

Maak een 3-5 minuten durende podcast-stijl conversatie over dit onderwerp uit ${subject}:

${text.substring(0, 2000)}

REGELS:
1. Begin met een hook ("Wow Liam, dit is echt interessant!")
2. Leg moeilijke woorden uit in simpele taal
3. Gebruik analogieën en voorbeelden uit het dagelijks leven
4. Maak af en toe een grappige opmerking (niet overdreven)
5. Eindig met een korte samenvatting
6. Schrijf in natuurlijke spreektaal, alsof ze echt praten
7. Maximum 15 wisselingen tussen de sprekers

Format als dialoog:
Liam: [tekst]
Emma: [tekst]
Liam: [tekst]
`;

    try {
      const response = await this.model.generateContent(prompt);
      return response.response.text();
    } catch (error) {
      console.error('Error generating audio overview:', error);
      throw new Error('Kon geen audio overview genereren.');
    }
  }

  async generateMindMap(text: string): Promise<MindMapData> {
    const prompt = `
Analyseer deze tekst en maak een mind map structuur:

${text.substring(0, 1500)}

Return als GELDIG JSON (GEEN markdown, GEEN backticks):
{
  "center": "Hoofdconcept (1-3 woorden)",
  "branches": [
    {
      "id": "branch-1",
      "label": "Subonderwerp 1",
      "subbranches": ["Detail A", "Detail B"],
      "connectionsTo": [],
      "color": "#3B82F6"
    },
    {
      "id": "branch-2",
      "label": "Subonderwerp 2",
      "subbranches": ["Detail C", "Detail D"],
      "connectionsTo": [0],
      "color": "#10B981"
    }
  ]
}

Maak maximaal 6 branches met elk 2-4 subbranches.
`;

    try {
      const response = await this.model.generateContent(prompt);
      const text = response.response.text();

      let cleaned = text.trim();
      cleaned = cleaned.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      cleaned = cleaned.replace(/^[^{]*/, '').replace(/[^}]*$/, '');

      return JSON.parse(cleaned);
    } catch (error) {
      console.error('Error generating mind map:', error);
      throw new Error('Kon geen mind map genereren.');
    }
  }

  async generateSummary(text: string, subject: Subject): Promise<string> {
    const prompt = `
Vat deze tekst over ${subject} samen in 3-5 korte punten voor Nederlandse scholieren:

${text.substring(0, 2000)}

Gebruik bullet points en heldere taal.
`;

    try {
      const response = await this.model.generateContent(prompt);
      return response.response.text();
    } catch (error) {
      console.error('Error generating summary:', error);
      throw new Error('Kon geen samenvatting genereren.');
    }
  }

  async evaluateTeachMode(
    subject: Subject,
    topic: string,
    userExplanation: string
  ): Promise<{
    understanding: number;
    feedback: string;
    missingPoints: string[];
    strengths: string[];
  }> {
    const prompt = `
Je bent een docent die een leerling evalueert die een concept probeert uit te leggen.

Vak: ${subject}
Onderwerp: ${topic}
Uitleg van leerling:
"${userExplanation}"

Beoordeel de uitleg op:
1. Begrip van het onderwerp (0-100)
2. Geef constructieve feedback
3. Welke belangrijke punten ontbreken?
4. Wat deed de leerling goed?

Return als GELDIG JSON (GEEN markdown):
{
  "understanding": 75,
  "feedback": "Je uitleg is...",
  "missingPoints": ["Punt 1", "Punt 2"],
  "strengths": ["Goed punt 1", "Goed punt 2"]
}
`;

    try {
      const response = await this.model.generateContent(prompt);
      const text = response.response.text();

      let cleaned = text.trim();
      cleaned = cleaned.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      cleaned = cleaned.replace(/^[^{]*/, '').replace(/[^}]*$/, '');

      return JSON.parse(cleaned);
    } catch (error) {
      console.error('Error evaluating teach mode:', error);
      throw new Error('Kon uitleg niet evalueren.');
    }
  }

  async generateImage(prompt: string): Promise<string> {
    // Using Gemini's Imagen capability for Nano Banana integration
    // Note: This requires Imagen API access
    try {
      const imagePrompt = `Generate a simple, educational illustration: ${prompt}.
      Style: Clean, colorful, suitable for students, minimalist.`;

      // For now, return a placeholder since Imagen might need separate setup
      // In production, you'd use the Imagen API here
      return `https://via.placeholder.com/400x300?text=${encodeURIComponent(prompt)}`;
    } catch (error) {
      console.error('Error generating image:', error);
      return '';
    }
  }
}

export const geminiService = new GeminiService();
