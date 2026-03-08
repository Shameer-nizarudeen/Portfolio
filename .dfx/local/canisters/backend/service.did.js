export const idlFactory = ({ IDL }) => {
  const CaseStudy = IDL.Record({
    'result' : IDL.Text,
    'title' : IDL.Text,
    'description' : IDL.Text,
    'technologies' : IDL.Vec(IDL.Text),
  });
  const Experience = IDL.Record({
    'responsibilities' : IDL.Vec(IDL.Text),
    'endDate' : IDL.Text,
    'company' : IDL.Text,
    'position' : IDL.Text,
    'startDate' : IDL.Text,
  });
  const Time = IDL.Int;
  const PersonalInfo = IDL.Record({
    'bio' : IDL.Text,
    'linkedIn' : IDL.Text,
    'title' : IDL.Text,
    'name' : IDL.Text,
    'email' : IDL.Text,
    'phone' : IDL.Text,
    'location' : IDL.Text,
  });
  const Skill = IDL.Record({ 'name' : IDL.Text, 'proficiency' : IDL.Nat8 });
  const Tool = IDL.Record({ 'name' : IDL.Text, 'category' : IDL.Text });
  return IDL.Service({
    'getCaseStudies' : IDL.Func([], [IDL.Vec(CaseStudy)], ['query']),
    'getExperiences' : IDL.Func([], [IDL.Vec(Experience)], ['query']),
    'getLastUpdateTime' : IDL.Func([], [Time], ['query']),
    'getPersonalInfo' : IDL.Func([], [PersonalInfo], ['query']),
    'getSkills' : IDL.Func([], [IDL.Vec(Skill)], ['query']),
    'getTools' : IDL.Func([], [IDL.Vec(Tool)], ['query']),
    'initialize' : IDL.Func(
        [
          PersonalInfo,
          IDL.Vec(Skill),
          IDL.Vec(Tool),
          IDL.Vec(CaseStudy),
          IDL.Vec(Experience),
        ],
        [],
        [],
      ),
  });
};
export const init = ({ IDL }) => { return []; };
