import type { Principal } from '@icp-sdk/core/principal';
import type { ActorMethod } from '@icp-sdk/core/agent';
import type { IDL } from '@icp-sdk/core/candid';

export interface CaseStudy {
  'result' : string,
  'title' : string,
  'description' : string,
  'technologies' : Array<string>,
}
export interface Experience {
  'responsibilities' : Array<string>,
  'endDate' : string,
  'company' : string,
  'position' : string,
  'startDate' : string,
}
export interface PersonalInfo {
  'bio' : string,
  'linkedIn' : string,
  'title' : string,
  'name' : string,
  'email' : string,
  'phone' : string,
  'location' : string,
}
export interface Skill { 'name' : string, 'proficiency' : number }
export type Time = bigint;
export interface Tool { 'name' : string, 'category' : string }
export interface _SERVICE {
  'getCaseStudies' : ActorMethod<[], Array<CaseStudy>>,
  'getExperiences' : ActorMethod<[], Array<Experience>>,
  'getLastUpdateTime' : ActorMethod<[], Time>,
  'getPersonalInfo' : ActorMethod<[], PersonalInfo>,
  'getSkills' : ActorMethod<[], Array<Skill>>,
  'getTools' : ActorMethod<[], Array<Tool>>,
  'initialize' : ActorMethod<
    [
      PersonalInfo,
      Array<Skill>,
      Array<Tool>,
      Array<CaseStudy>,
      Array<Experience>,
    ],
    undefined
  >,
}
export declare const idlFactory: IDL.InterfaceFactory;
export declare const init: (args: { IDL: typeof IDL }) => IDL.Type[];
