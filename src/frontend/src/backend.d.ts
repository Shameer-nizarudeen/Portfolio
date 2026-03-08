import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PersonalInfo {
    bio: string;
    linkedIn: string;
    title: string;
    name: string;
    email: string;
    phone: string;
    location: string;
}
export type Time = bigint;
export interface Tool {
    name: string;
    category: string;
}
export interface Skill {
    name: string;
    proficiency: number;
}
export interface Experience {
    responsibilities: Array<string>;
    endDate: string;
    company: string;
    position: string;
    startDate: string;
}
export interface CaseStudy {
    result: string;
    title: string;
    description: string;
    technologies: Array<string>;
}
export interface backendInterface {
    getCaseStudies(): Promise<Array<CaseStudy>>;
    getExperiences(): Promise<Array<Experience>>;
    getLastUpdateTime(): Promise<Time>;
    getPersonalInfo(): Promise<PersonalInfo>;
    getSkills(): Promise<Array<Skill>>;
    getTools(): Promise<Array<Tool>>;
    initialize(newPersonalInfo: PersonalInfo, newSkills: Array<Skill>, newTools: Array<Tool>, newCaseStudies: Array<CaseStudy>, newExperiences: Array<Experience>): Promise<void>;
}
