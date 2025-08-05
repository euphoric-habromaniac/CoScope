import {
  type User,
  type InsertUser,
  type UpsertUser,
  type Assessment,
  type InsertAssessment,
  type Question,
  type InsertQuestion,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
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
    this.initializeQuestionsFromFile();
  }

  private initializeQuestionsFromFile() {
    // Questions for parents of children aged 8-13
    const parentsQuestions8to13: InsertQuestion[] = [
      {
        text: "Does your child have trouble sounding out new or unfamiliar words while reading?",
        description: "Screens for difficulties in decoding—core to dyslexia and reading challenges.",
        category: "reading",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child read much more slowly than other children their age?",
        description: "Measures reading fluency; may indicate dyslexia or general reading delay.",
        category: "reading",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child frequently make spelling errors or spell the same word differently within one piece of writing?",
        description: "Flags inconsistent spelling, which is common in dyslexia and written expression disorders.",
        category: "reading",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child have difficulty understanding or remembering what they just read?",
        description: "Assesses reading comprehension and working memory, relevant to dyslexia and broader learning concerns.",
        category: "reading",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child's writing have frequent grammar mistakes, run-on sentences, or seem disorganized?",
        description: "Screens for written expression difficulties (dysgraphia, SLD).",
        category: "reading",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Is your child's handwriting noticeably messier than that of peers?",
        description: "Assesses graphomotor issues, suggestive of dysgraphia or fine-motor difficulties.",
        category: "reading",
        ageGroup: "8-13",
        userRole: "child",
        weight: 1
      },
      {
        text: "Does your child frequently lose their place, skip lines, or skip words while reading?",
        description: "Can signal attention issues, tracking problems, or dyslexia.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child often forget instructions or need directions repeated?",
        description: "Measures working memory and attention, pertinent to ADHD and learning disorders.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Is it difficult for your child to begin or finish assignments without reminders?",
        description: "Tests executive function and motivation, possible in ADHD, anxiety, or SLD.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child frequently fidget, have trouble sitting still, or leave their seat when expected to remain seated?",
        description: "Assesses hyperactivity and impulsivity, classic in ADHD.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child seem distracted, daydream often, or struggle to pay attention to tasks?",
        description: "Screens for inattentive behaviors, important for ADHD and other concerns.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child avoid reading, writing, or math homework whenever possible?",
        description: "Behavioral avoidance signals potential anxiety or specific learning difficulties.",
        category: "emotional",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child appear anxious, worried, or very self-critical about schoolwork or homework?",
        description: "Looks for anxiety or low self-esteem often paired with learning disorders.",
        category: "emotional",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Has your child voiced frustration, sadness, or embarrassment related to academics?",
        description: "Captures mood or emotional impact of academic struggles.",
        category: "emotional",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Is your child disorganized or prone to losing homework, books, or other school materials?",
        description: "Screens for executive functioning difficulties, common in ADHD and learning disorders.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "child",
        weight: 1
      },
      {
        text: "Does your child blurt out answers or interrupt conversations often?",
        description: "Tests impulsivity and self-regulation, often found in ADHD.",
        category: "social",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child find it hard to stick with a task or finish things that take a while?",
        description: "Sustained attention and executive function screening; important for multiple disorders.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child struggle to remember basic math facts or do simple calculations quickly?",
        description: "Checks for math disability (dyscalculia).",
        category: "reading",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child become frustrated or give up quickly when academic tasks are challenging?",
        description: "Screens for emotional/behavioral responses to learning difficulties.",
        category: "emotional",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child avoid socializing, rarely has friends, or struggles with peer relationships?",
        description: "Looks for social withdrawal or social anxiety, which may co-occur with learning challenges.",
        category: "social",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child have trouble following and remembering oral directions?",
        description: "Tests auditory working memory and processing.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "child",
        weight: 2
      },
      {
        text: "Does your child struggle with taking turns or sharing in games or conversations?",
        description: "Measures social skills and self-regulation.",
        category: "social",
        ageGroup: "8-13",
        userRole: "child",
        weight: 1
      }
    ];

    // Questions for teachers of students aged 8-13
    const teacherQuestions8to13: InsertQuestion[] = [
      {
        text: "Does the student often struggle to sound out or decode unfamiliar words when reading?",
        description: "Assesses reading-specific decoding difficulties, classic in dyslexia.",
        category: "reading",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student have noticeably slower reading fluency compared to classmates?",
        description: "Measures word reading speed; a core dyslexia marker but also relevant for general learning challenges.",
        category: "reading",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student frequently make the same spelling mistakes or spell the same word differently within a single assignment?",
        description: "Screens for inconsistent, phonologically weak spelling (dyslexia, written expression disorder).",
        category: "reading",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student have difficulty understanding or remembering what was just read?",
        description: "Assesses reading comprehension and working memory, relevant to both dyslexia and other cognitive difficulties.",
        category: "reading",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student's written work contain frequent grammar errors, incomplete thoughts, or disorganized structure?",
        description: "Measures written expression difficulties, possible in language-based learning disorders or inattentive presentations of ADHD.",
        category: "reading",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student have noticeably messy or hard-to-read handwriting compared to peers?",
        description: "Assesses graphomotor deficits, often present in dysgraphia and sometimes seen with ADHD.",
        category: "reading",
        ageGroup: "8-13",
        userRole: "student",
        weight: 1
      },
      {
        text: "Does the student often lose track of their place when reading or skip lines/words?",
        description: "Can reflect attention, visual processing, or dyslexia-related tracking issues.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student frequently forget instructions or need them repeated?",
        description: "Tests working memory and attention, important for both SLD and ADHD.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student have difficulty starting or completing assignments without repeated prompting?",
        description: "Suggests executive functioning or motivation issues, frequently seen with ADHD or mood problems.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student fidget, leave their seat at inappropriate times, or have trouble staying seated during lessons?",
        description: "Reflects hyperactivity/impulsivity, hallmark of ADHD.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student daydream, appear distracted, or struggle to focus on lessons or tasks?",
        description: "Screens for inattentiveness, possible in ADHD, anxiety, or learning disorders.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student avoid reading, writing, or math tasks whenever possible?",
        description: "Behavioral avoidance often signals anxiety or specific learning challenges.",
        category: "emotional",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student appear anxious, worried, or overly self-critical about schoolwork?",
        description: "Screens for symptoms of anxiety or low self-esteem, often co-occurring with learning disabilities.",
        category: "emotional",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Has the student expressed frustration, sadness, or embarrassment related to academic tasks?",
        description: "Measures emotional impact and internalizing symptoms associated with academic struggles.",
        category: "emotional",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student have difficulty organizing materials (e.g., losing homework, messy desk)?",
        description: "Screens for executive functioning or inattentive behaviors, common in ADHD and some learning disorders.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "student",
        weight: 1
      },
      {
        text: "Does the student speak or blurt out answers without raising their hand or listening for instructions?",
        description: "Impulsivity and poor self-regulation, seen in ADHD and some behavioral disorders.",
        category: "social",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student have trouble staying on task or completing multi-step activities?",
        description: "Tests sustained attention and executive function, relevant to multiple learning and behavioral disorders.",
        category: "attention",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student struggle to remember basic math facts or have slow math computation skills?",
        description: "Screens for math-based learning disorder (dyscalculia).",
        category: "reading",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student display frequent avoidance, frustration, or 'giving up' with challenging schoolwork?",
        description: "Behavioral response to repeated academic struggle; flags possible SLDs, anxiety, or low mood.",
        category: "emotional",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      },
      {
        text: "Does the student seem withdrawn, rarely participate, or have difficulty making friends?",
        description: "Reflects possible social anxiety, depression, or withdrawal due to academic struggles.",
        category: "social",
        ageGroup: "8-13",
        userRole: "student",
        weight: 2
      }
    ];

    // Add all questions
    [...parentsQuestions8to13, ...teacherQuestions8to13].forEach(questionData => {
      const question: Question = {
        id: randomUUID(),
        text: questionData.text,
        description: questionData.description || null,
        category: questionData.category,
        ageGroup: questionData.ageGroup || null,
        userRole: questionData.userRole || null,
        weight: questionData.weight || 1
      };
      this.questions.set(question.id, question);
    });
  }

  // User methods for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const existingUser = this.users.get(userData.id!);
    
    if (existingUser) {
      // Update existing user
      const updatedUser: User = {
        ...existingUser,
        ...userData,
        updatedAt: new Date(),
      };
      this.users.set(updatedUser.id, updatedUser);
      return updatedUser;
    } else {
      // Create new user
      const newUser: User = {
        id: userData.id || randomUUID(),
        email: userData.email || null,
        firstName: userData.firstName || null,
        lastName: userData.lastName || null,
        profileImageUrl: userData.profileImageUrl || null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.users.set(newUser.id, newUser);
      return newUser;
    }
  }

  // Assessment methods
  async getAssessment(id: string): Promise<Assessment | undefined> {
    return this.assessments.get(id);
  }

  async createAssessment(assessmentData: InsertAssessment): Promise<Assessment> {
    const assessment: Assessment = {
      id: randomUUID(),
      userId: assessmentData.userId || null,
      userRole: assessmentData.userRole,
      ageGroup: assessmentData.ageGroup || null,
      responses: assessmentData.responses,
      results: assessmentData.results,
      isAnonymous: assessmentData.isAnonymous || 0,
      createdAt: new Date(),
    };
    this.assessments.set(assessment.id, assessment);
    return assessment;
  }

  async getUserAssessments(userId: string): Promise<Assessment[]> {
    return Array.from(this.assessments.values()).filter(
      assessment => assessment.userId === userId
    );
  }

  // Question methods
  async getQuestions(userRole?: string, ageGroup?: string): Promise<Question[]> {
    return Array.from(this.questions.values()).filter(question => {
      if (userRole && question.userRole && question.userRole !== userRole) {
        return false;
      }
      if (ageGroup && question.ageGroup && question.ageGroup !== ageGroup) {
        return false;
      }
      return true;
    });
  }

  async createQuestion(questionData: InsertQuestion): Promise<Question> {
    const question: Question = {
      id: randomUUID(),
      text: questionData.text,
      description: questionData.description || null,
      category: questionData.category,
      ageGroup: questionData.ageGroup || null,
      userRole: questionData.userRole || null,
      weight: questionData.weight || 1,
    };
    this.questions.set(question.id, question);
    return question;
  }
}

export const storage = new MemStorage();