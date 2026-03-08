import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

persistent actor {

  // Runtime state
  transient var initialized : Bool = false;
  transient var lastUpdateTime : Time.Time = 0;

  // Data types
  type PersonalInfo = {
    name : Text;
    title : Text;
    bio : Text;
    email : Text;
    phone : Text;
    linkedIn : Text;
    location : Text;
  };

  type Skill = {
    name : Text;
    proficiency : Nat8;
  };

  module Skill {
    public func compare(a : Skill, b : Skill) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  type Tool = {
    name : Text;
    category : Text;
  };

  module Tool {
    public func compare(a : Tool, b : Tool) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  type CaseStudy = {
    title : Text;
    description : Text;
    technologies : [Text];
    result : Text;
  };

  module CaseStudy {
    public func compare(a : CaseStudy, b : CaseStudy) : Order.Order {
      Text.compare(a.title, b.title);
    };
  };

  type Experience = {
    company : Text;
    position : Text;
    startDate : Text;
    endDate : Text;
    responsibilities : [Text];
  };

  module Experience {
    public func compare(a : Experience, b : Experience) : Order.Order {
      Text.compare(a.company, b.company);
    };
  };

  // Data collections
  transient let skills = List.empty<Skill>();
  transient let tools = List.empty<Tool>();
  transient let caseStudies = List.empty<CaseStudy>();
  transient let experiences = List.empty<Experience>();

  transient var personalInfo : ?PersonalInfo = null;

  // Initialize portfolio data
  public shared ({ caller }) func initialize(
    newPersonalInfo : PersonalInfo,
    newSkills : [Skill],
    newTools : [Tool],
    newCaseStudies : [CaseStudy],
    newExperiences : [Experience]
  ) : async () {

    if (initialized) {
      Runtime.trap("Already initialized");
    };

    personalInfo := ?newPersonalInfo;

    skills.clear();
    tools.clear();
    caseStudies.clear();
    experiences.clear();

    skills.addAll(newSkills.values());
    tools.addAll(newTools.values());
    caseStudies.addAll(newCaseStudies.values());
    experiences.addAll(newExperiences.values());

    initialized := true;
    lastUpdateTime := Time.now();
  };

  public query func getPersonalInfo() : async PersonalInfo {
    switch (personalInfo) {
      case (null) {
        Runtime.trap("Personal info not initialized");
      };
      case (?info) {
        info;
      };
    };
  };

  public query func getSkills() : async [Skill] {
    skills.toArray().sort();
  };

  public query func getTools() : async [Tool] {
    tools.toArray().sort();
  };

  public query func getCaseStudies() : async [CaseStudy] {
    caseStudies.toArray().sort();
  };

  public query func getExperiences() : async [Experience] {
    experiences.toArray().sort();
  };

  public query func getLastUpdateTime() : async Time.Time {
    lastUpdateTime;
  };

};