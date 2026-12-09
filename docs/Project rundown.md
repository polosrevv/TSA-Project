# **TSA Software Development Project — Project Summary**

## **Project Overview**

I’m developing an AI-powered, all-in-one educational platform designed primarily for STEM teachers, particularly those teaching mathematics, computer science, and technology.

The goal is to consolidate the tools teachers typically use into one integrated ecosystem, reducing their reliance on separate platforms like Google Classroom and Google Meet.

The platform will combine classroom management, instructional content, assignments, communication, assessments, grading, student analytics, and AI-powered educational features.

Its main differentiator is an intelligent student-modeling system that analyzes student performance over time to estimate comprehension, predict future performance, and provide actionable insights to teachers.

## **1\. Classroom Management**

The platform will provide teachers with tools to manage their entire classroom, including:

* Class creation and student enrollment.  
* Attendance tracking and student profiles.  
* Assignment creation and submission management.  
* Educational materials, readings, and videos.  
* Teacher-student communication.  
* Virtual classroom capabilities.  
* Gradebooks and academic records.

The intention is to provide a unified alternative to using multiple disconnected classroom platforms.

## **2\. Instruction and Adaptive Assessments**

Students will learn through structured instructional materials, including readings, explanations, examples, and videos.

After completing a lesson, students will take multiple-choice assessments to evaluate their initial understanding.

Based on their performance, the system will determine whether they should receive additional instruction, complete more practice questions, retake an assessment, or progress to an applied assessment.

Applied assessments will evaluate whether students can actually use what they’ve learned rather than simply recognize correct answers.

For computer science, these assessments will involve interactive coding exercises. The platform could analyze:

* Final solution correctness.  
* Algorithm selection and efficiency.  
* Time and space complexity.  
* Compilation errors and debugging attempts.  
* Number of code revisions and iterations.  
* Handling of edge cases.  
* Code quality and organization.  
* Problem-solving independence.  
* Ability to explain the solution.

The objective is to distinguish between successfully completing a problem and genuinely understanding its underlying concepts.

## **3\. Predictive Student Modeling (PyTorch)**

A major technical component will be a custom machine-learning model developed using PyTorch.

The model will analyze historical student performance and maintain an evolving representation of each student’s knowledge.

It will consider:

* Historical assessment results.  
* Individual question responses.  
* Subject, topic, and subtopic classifications.  
* Question difficulty and cognitive complexity.  
* Required and prerequisite skills.  
* Common mistakes and misconceptions.  
* Performance trends and learning progression.  
* Applied assessment and coding behavior.

Questions will have structured metadata describing their topics, difficulty, required skills, and prerequisites. Difficulty may be assigned through human evaluation and refined using empirical student performance data, accounting for the abilities of students answering each question.

The model’s intended capabilities include:

* Estimating topic-specific mastery.  
* Predicting the probability of answering future questions correctly.  
* Forecasting future assessment performance.  
* Identifying potential knowledge gaps.  
* Tracking changes in student performance over time.

Historical comprehension will influence how new observations are interpreted. A single incorrect answer should not erase previously demonstrated understanding. Instead, the model should update its estimates while accounting for historical performance and uncertainty.

## **4\. LLM Integration**

A large language model will operate alongside the predictive model.

The predictive model will handle structured data analysis, student modeling, and numerical predictions.

The LLM will:

* Translate model outputs into understandable explanations.  
* Generate personalized student feedback.  
* Explain mistakes and potential misconceptions.  
* Recommend targeted exercises and additional instruction.  
* Communicate relevant performance insights to teachers.

The LLM will serve primarily as the communication and feedback layer rather than independently determining student mastery.

Student information will be stored in structured profiles so the system can retrieve relevant historical context without requiring an entire student history to fit inside the LLM’s context window.

## **5\. Teacher Analytics**

Teachers will have access to dashboards displaying individual student progress and overall classroom performance.

They will be able to identify:

* Which topics individual students struggle with.  
* Which concepts the entire class has difficulty understanding.  
* How students are progressing over time.  
* Predicted assessment performance.  
* Common misconceptions and knowledge gaps.  
* Students who may benefit from additional instruction.

The platform will use this information to help teachers make more informed instructional decisions.

## **Overall Vision**

The project aims to combine the functionality of traditional classroom management software with an intelligent, data-driven educational system.

Rather than simply assigning grades, the platform will attempt to explain why students are struggling, track how their knowledge develops, predict future performance, and help teachers determine what students need to improve.

The primary target audience is STEM teachers. The intended long-term vision is a unified educational ecosystem that can replace multiple disconnected classroom tools while providing substantially deeper insight into student learning.

---

## **Evaluation Request**

Please critically evaluate this project as a high-school TSA Software Development competition entry.

Assess:

1. **Originality:** How differentiated is this concept from existing educational platforms?  
2. **Technical complexity:** How technically ambitious is the proposed architecture?  
3. **Innovation:** Is the predictive student-modeling system a meaningful differentiator, or does it resemble existing educational technology?  
4. **Feasibility:** What can realistically be implemented by a high-school student within approximately seven months?  
5. **Competition potential:** How competitive could this project be at the state and national levels?  
6. **Weaknesses:** What are the biggest architectural, technical, and conceptual flaws?  
7. **Scope:** Which features should be prioritized, reduced, or removed?  
8. **Judging perspective:** What questions or criticisms might TSA judges raise during the presentation and interview?

Please distinguish between the strength of the idea and the quality of its eventual implementation. Do not give inflated praise simply because the concept sounds ambitious. I want an honest, technically grounded evaluation.

