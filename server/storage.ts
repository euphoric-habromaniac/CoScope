import { type User, type InsertUser, type Assessment, type InsertAssessment, type Question, type InsertQuestion } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByFirebaseUid(firebaseUid: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Assessment methods
  getAssessment(id: string): Promise<Assessment | undefined>;
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
  getUserAssessments(userId: string): Promise<Assessment[]>;

  // Question methods
  getQuestions(userRole?: string, ageGroup?: string): Promise<Question[]>;
  createQuestion(question: InsertQuestion): Promise<Question>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private assessments: Map<string, Assessment>;
  private questions: Map<string, Question>;

  constructor() {
    this.users = new Map();
    this.assessments = new Map();
    this.questions = new Map();
    this.initializeQuestions();
  }

  private initializeQuestions() {
    const sampleQuestions: InsertQuestion[] = [
      // Attention & Focus Questions
      {
        text: "Does the individual have difficulty staying focused on tasks or activities?",
        description: "This includes both work/school tasks and recreational activities that require sustained attention.",
        category: "attention",
        ageGroup: null,
        userRole: null,
        weight: 2
      },
      {
        text: "Do they often seem to not listen when spoken to directly?",
        description: "Even when there are no obvious distractions present.",
        category: "attention",
        ageGroup: null,
        userRole: null,
        weight: 2
      },
      {
        text: "Are they easily distracted by external stimuli?",
        description: "Such as sounds, movement, or other environmental factors.",
        category: "attention",
        ageGroup: null,
        userRole: null,
        weight: 1
      },
      {
        text: "Do they have trouble organizing tasks and activities?",
        description: "Difficulty with time management, messy work, poor time management.",
        category: "attention",
        ageGroup: null,
        userRole: null,
        weight: 2
      },
      {
        text: "Do they frequently lose things necessary for tasks?",
        description: "Such as school materials, tools, keys, paperwork, eyeglasses, mobile phones.",
        category: "attention",
        ageGroup: null,
        userRole: null,
        weight: 1
      },

      // Emotional Regulation Questions
      {
        text: "Do they have difficulty controlling their emotions when frustrated?",
        description: "Outbursts, excessive crying, or anger that seems disproportionate.",
        category: "emotional",
        ageGroup: null,
        userRole: null,
        weight: 2
      },
      {
        text: "Do they seem to worry excessively about everyday situations?",
        description: "Persistent worry about school performance, social situations, or future events.",
        category: "emotional",
        ageGroup: null,
        userRole: null,
        weight: 2
      },
      {
        text: "Are they often sad or withdrawn from activities they used to enjoy?",
        description: "Loss of interest in hobbies, social activities, or previously enjoyed experiences.",
        category: "emotional",
        ageGroup: null,
        userRole: null,
        weight: 2
      },
      {
        text: "Do they have trouble sleeping or experience changes in appetite?",
        description: "Difficulty falling asleep, staying asleep, or significant changes in eating habits.",
        category: "emotional",
        ageGroup: null,
        userRole: null,
        weight: 1
      },
      {
        text: "Do they express feelings of worthlessness or excessive guilt?",
        description: "Self-criticism, feeling like a burden, or guilt about normal childhood mistakes.",
        category: "emotional",
        ageGroup: null,
        userRole: null,
        weight: 2
      },

      // Reading Fluency Questions
      {
        text: "Do they read significantly slower than their peers?",
        description: "Takes much longer to complete reading assignments of similar difficulty.",
        category: "reading",
        ageGroup: null,
        userRole: null,
        weight: 2
      },
      {
        text: "Do they frequently confuse letters that look similar?",
        description: "Such as b/d, p/q, or m/w, especially beyond typical developmental stages.",
        category: "reading",
        ageGroup: null,
        userRole: null,
        weight: 2
      },
      {
        text: "Do they have trouble understanding what they read?",
        description: "Can read the words but struggles to comprehend the meaning or remember details.",
        category: "reading",
        ageGroup: null,
        userRole: null,
        weight: 2
      },
      {
        text: "Do they avoid reading activities or express strong dislike for reading?",
        description: "Reluctance to read aloud, avoidance of books, or distress when asked to read.",
        category: "reading",
        ageGroup: null,
        userRole: null,
        weight: 1
      },
      {
        text: "Do they have difficulty with spelling or writing?",
        description: "Inconsistent spelling of the same word, trouble organizing thoughts in writing.",
        category: "reading",
        ageGroup: null,
        userRole: null,
        weight: 1
      },

      // Social Interaction Questions
      {
        text: "Do they have difficulty making or keeping friends?",
        description: "Struggles with peer relationships, often plays alone, or has conflict with peers.",
        category: "social",
        ageGroup: null,
        userRole: null,
        weight: 2
      },
      {
        text: "Do they have trouble understanding social cues?",
        description: "Difficulty reading facial expressions, body language, or tone of voice.",
        category: "social",
        ageGroup: null,
        userRole: null,
        weight: 2
      },
      {
        text: "Do they interrupt conversations or have trouble taking turns?",
        description: "Difficulty with back-and-forth conversation or waiting for their turn to speak.",
        category: "social",
        ageGroup: null,
        userRole: null,
        weight: 1
      },
      {
        text: "Are they overly sensitive to criticism or rejection?",
        description: "Strong emotional reactions to feedback or perceived social slights.",
        category: "social",
        ageGroup: null,
        userRole: null,
        weight: 1
      },
      {
        text: "Do they prefer solitary activities over group activities?",
        description: "Consistently chooses to be alone rather than participate in group settings.",
        category: "social",
        ageGroup: null,
        userRole: null,
        weight: 1
      }
    ];

    sampleQuestions.forEach(q => {
      const question: Question = { 
        ...q, 
        id: randomUUID(),
        description: q.description || null,
        ageGroup: q.ageGroup || null,
        userRole: q.userRole || null,
        weight: q.weight || 1
      };
      this.questions.set(question.id, question);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async getUserByFirebaseUid(firebaseUid: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.firebaseUid === firebaseUid);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  // Assessment methods
  async getAssessment(id: string): Promise<Assessment | undefined> {
    return this.assessments.get(id);
  }

  async createAssessment(insertAssessment: InsertAssessment): Promise<Assessment> {
    const id = randomUUID();
    const assessment: Assessment = { 
      ...insertAssessment,
      id,
      userId: insertAssessment.userId || null,
      ageGroup: insertAssessment.ageGroup || null,
      isAnonymous: insertAssessment.isAnonymous || 0,
      createdAt: new Date()
    };
    this.assessments.set(id, assessment);
    return assessment;
  }

  async getUserAssessments(userId: string): Promise<Assessment[]> {
    return Array.from(this.assessments.values()).filter(
      assessment => assessment.userId === userId
    );
  }

  // Question methods
  async getQuestions(userRole?: string, ageGroup?: string): Promise<Question[]> {
    const allQuestions = Array.from(this.questions.values());
    
    return allQuestions.filter(question => {
      // Filter by user role if specified
      if (userRole && question.userRole && question.userRole !== userRole) {
        return false;
      }
      
      // Filter by age group if specified
      if (ageGroup && question.ageGroup && question.ageGroup !== ageGroup) {
        return false;
      }
      
      return true;
    });
  }

  async createQuestion(insertQuestion: InsertQuestion): Promise<Question> {
    const id = randomUUID();
    const question: Question = { 
      ...insertQuestion, 
      id,
      description: insertQuestion.description || null,
      ageGroup: insertQuestion.ageGroup || null,
      userRole: insertQuestion.userRole || null,
      weight: insertQuestion.weight || 1
    };
    this.questions.set(id, question);
    return question;
  }
}

export const storage = new MemStorage();
