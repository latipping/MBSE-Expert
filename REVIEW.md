# Question review

The four earlier trainers (SysML certification, SysML v2 Model User, UML certification and UAF Model User) were merged into one bank. Every question was checked by script for self-reference and give-away wording, duplicate or doubly-correct options, blanks that broke words or names, and consistency between questions that share the same wording. A large sample of the hand-written (non-generated) questions was also read through by eye.

| Bank | Before | After | Removed | Changed |
|---|---|---|---|---|
| SysML v1 (OCSMP) | 1222 | 1151 | 71 | 50 |
| SysML v2 | 1058 | 1027 | 31 | 323 |
| UML 2 (OCUP 2) | 1878 | 1840 | 38 | 519 |
| UAF | 1000 | 932 | 68 | 42 |

## What was wrong, and what changed

- **Self-referential questions.** The question named its own answer: UAF grid questions such as “Which aspect does the Services Connectivity view belong to?”, notation questions where the symbol’s keyword (for example «satisfy») is the element’s name, SysML v2 “which notation declares an allocation definition?” where only one option contained `allocation def`, and “complete the statement” items whose blanked term was still printed elsewhere in the sentence. These were removed, or reworded where a better stem was possible.
- **Trick give-aways.** “A ____” versus “An ____” told you whether the answer starts with a vowel (now “A(n) ____”); options where only the right answer (or only the wrong ones) contained a blank; UML constraint names such as `(not_apply_to_self)` printed next to the question.
- **Two right answers.** Questions whose blanked wording fitted two options equally well (for example “The ____ bound of the multiplicity interval”, lower and upper), a UAF Person question with two copies of the same definition, and UAF elements whose definitions the DMM copies verbatim from Process.
- **Errors and mangled text.** Blanks inserted inside words (“Actual____s”, “____alResources”), stray markup (`code>`), invalid SysML v2 syntax (`part vehicle.engine.mass`), a self-referential UAF definition (“one CapabilityDependency is dependent from another”), a duplicated option, a question asking for an unspecified “default” multiplicity, and grammar.

## Every changed or removed question

### SysML v1 (OCSMP)

- **#0** On a SysML diagram you see: a rectangle with the keyword «block» and compartments such as parts, references, values and operations. What does it represent?  
  removed: self-referential: The symbol’s keyword «block» names the answer.
- **#1** How is a block shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «block», which is the element’s own name.
- **#10** On a SysML diagram you see: a rectangle with the keyword «valueType». What does it represent?  
  removed: self-referential: The symbol’s keyword «valueType» names the answer.
- **#11** How is a value type shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «valueType», which is the element’s own name.
- **#12** On a SysML diagram you see: a rectangle with the keyword «enumeration» listing named literals. What does it represent?  
  removed: self-referential: The symbol’s keyword «enumeration» names the answer.
- **#13** How is an enumeration shown in SysML notation?  
  tidied: Grammar (“a” / “an”). removed: self-referential: Only the right answer carries the keyword «enumeration», which is the element’s own name.
- **#15** How is an atomic flow port shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#31** How is an item flow shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#33** How is a constraint block shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «constraint», which is the element’s own name.
- **#44** On a SysML diagram you see: a dashed arrow with the keyword «import». What does it represent?  
  removed: self-referential: The symbol’s keyword «import» names the answer.
- **#45** How is an import (public) shown in SysML notation?  
  tidied: Grammar (“a” / “an”). removed: self-referential: Only the right answer carries the keyword «import», which is the element’s own name.
- **#46** On a SysML diagram you see: a dashed arrow with the keyword «access». What does it represent?  
  removed: self-referential: The symbol’s keyword «access» names the answer.
- **#47** How is a private import (access) shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «access», which is the element’s own name.
- **#48** On a SysML diagram you see: a package-like folder with the keyword «view». What does it represent?  
  removed: self-referential: The symbol’s keyword «view» names the answer.
- **#49** How is a view shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «view», which is the element’s own name.
- **#50** On a SysML diagram you see: a class rectangle with the keyword «viewpoint» listing stakeholders, purpose, concerns, languages and methods. What does it represen…  
  removed: self-referential: The symbol’s keyword «viewpoint» names the answer.
- **#51** How is a viewpoint shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «viewpoint», which is the element’s own name.
- **#52** On a SysML diagram you see: a dashed arrow with the keyword «conform» from a view to a viewpoint. What does it represent?  
  removed: self-referential: The symbol’s keyword «conform» names the answer.
- **#53** How is a conform shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «conform», which is the element’s own name.
- **#54** On a SysML diagram you see: a package symbol with the keyword «modelLibrary». What does it represent?  
  removed: self-referential: The symbol’s keyword «modelLibrary» names the answer.
- **#55** How is a model library shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «modelLibrary», which is the element’s own name.
- **#56** On a SysML diagram you see: a package symbol with a small triangle in its tab, or the keyword «model». What does it represent?  
  removed: self-referential: The symbol’s keyword names the answer.
- **#57** How is a model shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «model», which is the element’s own name.
- **#59** How is an extension shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#63** How is an action shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#69** How is an accept event action shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#71** How is an accept time event action shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#73** How is an initial node shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#75** How is an activity final node shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#89** How is an activity parameter node shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#90** On a SysML diagram you see: a rectangle with the keyword «datastore». What does it represent?  
  removed: self-referential: The symbol’s keyword «datastore» names the answer.
- **#91** How is a data store node shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «datastore», which is the element’s own name.
- **#92** On a SysML diagram you see: a rectangle with the keyword «centralBuffer». What does it represent?  
  removed: self-referential: The symbol’s keyword «centralBuffer» names the answer.
- **#93** How is a central buffer node shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «centralBuffer», which is the element’s own name.
- **#95** How is an interruptible activity region shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#97** How is an activity partition shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#103** How is an initial pseudostate shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#115** How is an entry point shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#117** How is an exit point shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#121** How is an orthogonal (concurrent) regions shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#129** How is an asynchronous message shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#133** How is an execution specification (activation) shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#135** How is an interaction use shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#149** How is an actor shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#154** On a SysML diagram you see: a dashed arrow labelled «include» from one use case to another. What does it represent?  
  removed: self-referential: The symbol’s keyword «include» names the answer.
- **#155** How is an include shown in SysML notation?  
  tidied: Grammar (“a” / “an”). removed: self-referential: Only the right answer carries the keyword «include», which is the element’s own name.
- **#156** On a SysML diagram you see: a dashed arrow labelled «extend» pointing to the base use case. What does it represent?  
  removed: self-referential: The symbol’s keyword «extend» names the answer.
- **#157** How is an extend shown in SysML notation?  
  tidied: Grammar (“a” / “an”). removed: self-referential: Only the right answer carries the keyword «extend», which is the element’s own name.
- **#159** How is an association shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#160** On a SysML diagram you see: a rectangle with the keyword «requirement» and compartments for id and text. What does it represent?  
  removed: self-referential: The symbol’s keyword names the answer.
- **#161** How is a requirement shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «requirement», which is the element’s own name.
- **#164** On a SysML diagram you see: a dashed arrow labelled «satisfy». What does it represent?  
  removed: self-referential: The symbol’s keyword «satisfy» names the answer.
- **#165** How is a satisfy relationship shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «satisfy», which is the element’s own name.
- **#166** On a SysML diagram you see: a dashed arrow labelled «verify». What does it represent?  
  removed: self-referential: The symbol’s keyword «verify» names the answer.
- **#167** How is a verify relationship shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «verify», which is the element’s own name.
- **#168** On a SysML diagram you see: a dashed arrow labelled «refine». What does it represent?  
  removed: self-referential: The symbol’s keyword «refine» names the answer.
- **#169** How is a refine relationship shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «refine», which is the element’s own name.
- **#170** On a SysML diagram you see: a dashed arrow labelled «trace». What does it represent?  
  removed: self-referential: The symbol’s keyword «trace» names the answer.
- **#171** How is a trace relationship shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «trace», which is the element’s own name.
- **#172** On a SysML diagram you see: a dashed arrow labelled «copy». What does it represent?  
  removed: self-referential: The symbol’s keyword «copy» names the answer.
- **#173** How is a copy relationship shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «copy», which is the element’s own name.
- **#174** On a SysML diagram you see: a note symbol with the keyword «rationale». What does it represent?  
  removed: self-referential: The symbol’s keyword «rationale» names the answer.
- **#175** How is a rationale shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «rationale», which is the element’s own name.
- **#176** On a SysML diagram you see: a note symbol with the keyword «problem». What does it represent?  
  removed: self-referential: The symbol’s keyword «problem» names the answer.
- **#177** How is a problem shown in SysML notation?  
  removed: self-referential: Only the right answer carries the keyword «problem», which is the element’s own name.
- **#181** How is an anchor shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#183** How is an allocate relationship shown in SysML notation?  
  tidied: Grammar (“a” / “an”). removed: self-referential: Only the right answer carries the keyword «allocate», which is the element’s own name.
- **#185** How is an allocation compartment shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#187** How is an allocation callout shown in SysML notation?  
  tidied: Grammar (“a” / “an”).
- **#189** How is an allocate activity partition shown in SysML notation?  
  tidied: Grammar (“a” / “an”). removed: self-referential: Only the right answer carries the keyword «allocate», which is the element’s own name.
- **#190** What is the diagram kind abbreviation used in the header of an activity diagram?  
  tidied: Grammar (“a” / “an”).
- **#193** Which model element types can the frame of an activity diagram designate?  
  tidied: Grammar (“a” / “an”). removed: self-referential: The diagram’s name is the answer.
- **#201** Which model element types can the frame of a state machine diagram designate?  
  removed: self-referential: The diagram’s name is the answer.
- **#210** What is the diagram kind abbreviation used in the header of an internal block diagram?  
  tidied: Grammar (“a” / “an”).
- **#213** Which model element types can the frame of an internal block diagram designate?  
  tidied: Grammar (“a” / “an”).
- **#267** Which interaction operator means: the events in the operand cannot be interleaved with events on the same lifelines from outside it?  
  corrected: Stem contained the answer (“a critical region”).
- **#273** Which interaction operator means: operand order is enforced across all lifelines, not just per lifeline?  
  corrected: Stem contained the answer (“strict sequencing”).
- **#320** Which SysML concept does the specification describe as follows? “A(n) ____ relationship is a generalization between a view and a viewpoint. The view ____ to the…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#321** Which SysML concept does the specification describe as follows? “A(n) ____ documents a deficiency, limitation, or failure of one or more model elements to satis…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#322** Which SysML concept does the specification describe as follows? “A(n) ____ documents the justification for decisions and the requirements, design, and other dec…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#323** Which SysML concept does the specification describe as follows? “A(n) ____ is a model element that represents a real world artifact that can be presented to sta…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#324** Which SysML concept does the specification describe as follows? “A(n) ____ is a specification of the conventions and rules for constructing and using a view for…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#325** Which SysML concept does the specification describe as follows? “A(n) ____ is a modular unit that describes the structure of a system or element. It may include…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#331** Which SysML concept does the specification describe as follows? “A(n) ____ defines types of values that may be used to express information about a system, but c…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#332** Which SysML concept does the specification describe as follows? “A(n) ____ describes the flow of items across a connector or an association. It may constrain th…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#333** Which SysML concept does the specification describe as follows? “A(n) ____ is a block that packages the statement of a constraint so it may be applied in a reus…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#335** Which SysML concept does the specification describe as follows? “A ____ is a behavior that is intended to represent an arbitrarily complex logical operator that…  
  corrected: Stem named the answer («controlOperator»). de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#342** Which SysML concept does the specification describe as follows? “A(n) ____ relationship is a dependency between a supplier requirement and a client requirement …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#343** Which SysML concept does the specification describe as follows? “A(n) ____ relationship is a dependency between two requirements in which a client requirement c…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#345** Which SysML concept does the specification describe as follows? “A(n) ____ specifies a capability or condition that must (or should) be satisfied. A(n) ____ may…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#346** Which SysML concept does the specification describe as follows? “A(n) ____ is a method for verifying a requirement is satisfied.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#347** Which SysML concept does the specification describe as follows? “A(n) ____ relationship is a dependency between a requirement and a model element that fulfills …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#349** Which SysML concept does the specification describe as follows? “A(n) ____ relationship is a dependency between a requirement and a test case or other model ele…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#385** What is the largest upper bound allowed for the multiplicity at the whole (composite, black-diamond) end of a composite association?  
  corrected: Asked for an unspecified default; rewritten to test the rule the specification actually states.
- **#657** Which MARTE package is concerned with clocks and their logical, discrete and dense models of temporal ordering?  
  corrected: Stem contained the answer (“time”).
- **#931** Which of the following are elements that can appear as notes in SysML? (Choose 3.)  
  corrected: Stem contained an answer (“comment”).
- **#932** Which of the following are elements that can appear as notes in SysML? (Choose 2.)  
  corrected: Stem contained an answer (“comment”).
- **#933** Which of the following are elements that can appear as notes in SysML? (Choose 2.)  
  corrected: Stem contained an answer (“comment”).
- **#934** Which of the following is one of the elements that can appear as notes in SysML?  
  corrected: Stem contained an answer (“comment”).
- **#1127** In a SysML model of a lift (elevator), a diagram shows a rectangle with the keyword «block» and compartments such as parts, references, values and operations. W…  
  removed: self-referential: The symbol’s keyword «block» names the answer.
- **#1132** In a SysML model of a submarine sonar, a diagram shows a rectangle with the keyword «valueType». What does it represent?  
  removed: self-referential: The symbol’s keyword «valueType» names the answer.
- **#1133** In a SysML model of a railway signalling system, a diagram shows a rectangle with the keyword «enumeration» listing named literals. What does it represent?  
  removed: self-referential: The symbol’s keyword «enumeration» names the answer.
- **#1149** In a SysML model of a medical infusion pump, a diagram shows a dashed arrow with the keyword «import». What does it represent?  
  removed: self-referential: The symbol’s keyword «import» names the answer.
- **#1150** In a SysML model of an aircraft landing gear, a diagram shows a dashed arrow with the keyword «access». What does it represent?  
  removed: self-referential: The symbol’s keyword «access» names the answer.
- **#1151** In a SysML model of a water treatment plant, a diagram shows a package-like folder with the keyword «view». What does it represent?  
  removed: self-referential: The symbol’s keyword «view» names the answer.
- **#1152** In a SysML model of a medical infusion pump, a diagram shows a class rectangle with the keyword «viewpoint» listing stakeholders, purpose, concerns, languages a…  
  removed: self-referential: The symbol’s keyword «viewpoint» names the answer.
- **#1153** In a SysML model of a wind turbine, a diagram shows a dashed arrow with the keyword «conform» from a view to a viewpoint. What does it represent?  
  removed: self-referential: The symbol’s keyword «conform» names the answer.
- **#1154** In a SysML model of an industrial robot, a diagram shows a package symbol with the keyword «modelLibrary». What does it represent?  
  removed: self-referential: The symbol’s keyword «modelLibrary» names the answer.
- **#1155** In a SysML model of a submarine sonar, a diagram shows a package symbol with a small triangle in its tab, or the keyword «model». What does it represent?  
  removed: self-referential: The symbol’s keyword names the answer.
- **#1172** In a SysML model of an electric vehicle, a diagram shows a rectangle with the keyword «datastore». What does it represent?  
  removed: self-referential: The symbol’s keyword «datastore» names the answer.
- **#1173** In a SysML model of an industrial robot, a diagram shows a rectangle with the keyword «centralBuffer». What does it represent?  
  removed: self-referential: The symbol’s keyword «centralBuffer» names the answer.
- **#1204** In a SysML model of a medical infusion pump, a diagram shows a dashed arrow labelled «include» from one use case to another. What does it represent?  
  removed: self-referential: The symbol’s keyword «include» names the answer.
- **#1205** In a SysML model of a lift (elevator), a diagram shows a dashed arrow labelled «extend» pointing to the base use case. What does it represent?  
  removed: self-referential: The symbol’s keyword «extend» names the answer.
- **#1207** In a SysML model of a railway signalling system, a diagram shows a rectangle with the keyword «requirement» and compartments for id and text. What does it repre…  
  removed: self-referential: The symbol’s keyword names the answer.
- **#1209** In a SysML model of a lift (elevator), a diagram shows a dashed arrow labelled «satisfy». What does it represent?  
  removed: self-referential: The symbol’s keyword «satisfy» names the answer.
- **#1210** In a SysML model of a medical infusion pump, a diagram shows a dashed arrow labelled «verify». What does it represent?  
  removed: self-referential: The symbol’s keyword «verify» names the answer.
- **#1211** In a SysML model of an electric vehicle, a diagram shows a dashed arrow labelled «refine». What does it represent?  
  removed: self-referential: The symbol’s keyword «refine» names the answer.
- **#1212** In a SysML model of a submarine sonar, a diagram shows a dashed arrow labelled «trace». What does it represent?  
  removed: self-referential: The symbol’s keyword «trace» names the answer.
- **#1213** In a SysML model of an electric vehicle, a diagram shows a dashed arrow labelled «copy». What does it represent?  
  removed: self-referential: The symbol’s keyword «copy» names the answer.
- **#1214** In a SysML model of a lift (elevator), a diagram shows a note symbol with the keyword «rationale». What does it represent?  
  removed: self-referential: The symbol’s keyword «rationale» names the answer.
- **#1215** In a SysML model of a medical infusion pump, a diagram shows a note symbol with the keyword «problem». What does it represent?  
  removed: self-referential: The symbol’s keyword «problem» names the answer.

### SysML v2

- **#7** Which property of Definition is described as: “The CaseUsages that are ownedUsages of this Definition.”?  
  tidied: Removed stray markup or metamodel noise from the text.
- **#32** Which SysML v2 metaclass has this rule? “The ownedActions of a(n) ____ are all its ownedUsages that are ActionUsages.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#33** Which SysML v2 metaclass has this rule? “The ownedAllocations of a(n) ____ are all its ownedUsages that are AllocationUsages.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#34** Which SysML v2 metaclass is described as follows? “A(n) ____ is a Usage that specifies a non-compositional (isComposite = false) reference to something. The def…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#42** Which property of Usage is described as: “The AttributeUsages that are nestedUsages of this Usage.”?  
  tidied: Removed stray markup or metamodel noise from the text.
- **#48** Which property of Usage is described as: “The EnumerationUsages that are nestedUsages of this Usage.”?  
  tidied: Removed stray markup or metamodel noise from the text.
- **#49** Which property of Usage is described as: “The FlowUsages that are nestedUsages of this Usage.”?  
  tidied: Removed stray markup or metamodel noise from the text.
- **#68** Which property of Usage is described as: “The Usages that are features of this Usage (not necessarily owned).”?  
  corrected: Blanking had removed the metaclass name too (“The ____ that are features of this ____”), so the stem was unreadable.
- **#71** Which SysML v2 metaclass has this rule? “If a(n) ____ has an owningVariationUsage, then it must directly or indirectly specialize that ____.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#72** Which SysML v2 metaclass has this rule? “If a(n) ____ has an owningVariationUsage, then it must have the same featuringTypes as that ____.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#76** Which SysML v2 metaclass has this rule? “All features of a(n) ____ must be non-composite.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#77** Which SysML v2 metaclass is described as follows? “A(n) ____ is an AttributeDefinition all of whose instances are given by an explicit list of enumeratedValues.…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#80** Which SysML v2 metaclass is described as follows? “A(n) ____ is an AttributeUsage whose attributeDefinition is an EnumerationDefinition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#82** Which SysML v2 metaclass is described as follows? “A(n) ____ is a Definition of a Class of individuals that have an independent life over time and potentially a…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#84** Which SysML v2 metaclass has this rule? “A(n) ____ with isIndividual = true must have a multiplicity that specializes Base::zeroOrOne from the Kernel Semantic L…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#85** Which SysML v2 metaclass is described as follows? “A(n) ____ is a Usage whose types are all Classes. Nominally, if a type is an OccurrenceDefinition, a(n) ____ …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#90** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize Occurrences::occurrences from the Kernel Semantic Library.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#93** Which SysML v2 metaclass is described as follows? “A(n) ____ is an OccurrenceDefinition of the Structure of things that may themselves be systems or parts of sy…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#98** Which SysML v2 metaclass has this rule? “The itemDefinitions of a(n) ____ are those occurrenceDefinitions that are Structures.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#99** Which SysML v2 metaclass is described as follows? “A(n) ____ is an ItemDefinition of a Class of systems or parts of systems. Note that all parts may be consider…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#103** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize the ____ Parts::parts from the Systems Model Library.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#104** Which SysML v2 metaclass has this rule? “If a(n) ____ is owned via a StakeholderMembership, then it must directly or indirectly specialize either Requirements::…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#106** Which SysML v2 metaclass has this rule? “The originalPortDefinition of the ownedPortConjugator of a(n) ____ must be the originalPortDefinition of the ____.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#107** Which SysML v2 metaclass is described as follows? “A(n) ____ is a FeatureTyping whose type is a ConjugatedPortDefinition. (This relationship is intended to be a…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#109** Which SysML v2 metaclass is described as follows? “A(n) ____ is a Conjugation Relationship between a PortDefinition and its corresponding ConjugatedPortDefiniti…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#111** Which SysML v2 metaclass is described as follows? “A(n) ____ defines a point at which external entities can connect to and interact with a system or part of a s…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#114** Which SysML v2 metaclass has this rule? “The conjugatedPortDefinition of a(n) ____ is the ownedMember that is a ConjugatedPortDefinition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#115** Which SysML v2 metaclass has this rule? “Unless it is a ConjugatedPortDefinition, a(n) ____ must have exactly one ownedMember that is a ConjugatedPortDefinition…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#116** Which SysML v2 metaclass is described as follows? “A(n) ____ is a usage of a PortDefinition. A(n) ____ itself as well as all its nestedUsages must be referentia…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#119** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize the ____ Ports::ports from the Systems Model Library.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#121** Which SysML v2 metaclass is described as follows? “A(n) ____ is both a BindingConnector and a ConnectorAsUsage.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#123** Which SysML v2 metaclass is described as follows? “A(n) ____ is a PartDefinition that is also an AssociationStructure. The end Features of a(n) ____ must be Usa…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#126** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize the ____ Connections::Connection from the Systems Model Library.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#127** Which SysML v2 metaclass has this rule? “A(n) ____ must have isSufficient = true.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#128** Which SysML v2 metaclass is described as follows? “A(n) ____ is a ConnectorAsUsage that is also a PartUsage. Nominally, if its type is a ConnectionDefinition, t…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#131** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize the ____ Connections::connections from the Systems Model Library.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#132** Which SysML v2 metaclass is described as follows? “A(n) ____ is both a Connector and a Usage. ____ cannot itself be instantiated in a SysML model, but it is a b…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#134** Which SysML v2 metaclass is described as follows? “A(n) ____ is both a ConnectorAsUsage and a Succession.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#136** Which SysML v2 metaclass is described as follows? “A(n) ____ is a ConnectionDefinition all of whose ends are PortUsages, defining an interface between elements …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#139** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize the ____ Interfaces::Interface from the Systems Model Library.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#140** Which SysML v2 metaclass is described as follows? “A(n) ____ is a Usage of an InterfaceDefinition to represent an interface connecting parts of a system through…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#143** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize the ____ Interfaces::interfaces from the Systems Model Library.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#144** Which SysML v2 metaclass is described as follows? “A(n) ____ is a ConnectionDefinition that specifies that some or all of the responsibility to realize the inte…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#147** Which SysML v2 metaclass has this rule? “The allocations of a(n) ____ are all its usages that are AllocationUsages.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#148** Which SysML v2 metaclass is described as follows? “A(n) ____ is a usage of an AllocationDefinition asserting the allocation of the source feature to the target …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#151** Which SysML v2 metaclass is described as follows? “A(n) ____ is an ActionDefinition that is also an Interaction (which is both a KerML Behavior and Association)…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#154** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize the base ____ Flows::MessageAction from the Systems Model Library.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#155** Which SysML v2 metaclass has this rule? “A(n) ____ may not have more than two flowEnds.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#156** Which SysML v2 metaclass is described as follows? “A(n) ____ is an ActionUsage that is also a ConnectorAsUsage and a KerML Flow.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#159** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize the base ____ Flows::messages from the Systems Library model.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#160** Which SysML v2 metaclass is described as follows? “A(n) ____ is a FlowUsage that is also a KerML SuccessionFlow.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#162** Which SysML v2 metaclass is described as follows? “A(n) ____ is an ActionUsage that specifies the acceptance of an incomingTransfer from the Occurrence given by…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#166** Which SysML v2 metaclass has this rule? “A(n) ____ that is not the triggerAction of a TransitionUsage must directly or indirectly specialize the ActionUsage Act…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#168** Which SysML v2 metaclass is described as follows? “A(n) ____ is a Definition that is also a Behavior that defines an Action performed by a system or part of a s…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#171** Which SysML v2 metaclass has this rule? “The actions of a(n) ____ are those of its usages that are ActionUsages.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#172** Which SysML v2 metaclass is described as follows? “A(n) ____ is a Usage that is also a Step, and, so, is typed by a Behavior. Nominally, if the type is an Actio…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#175** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize the ____ Actions::actions from the Systems Model Library.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#176** Which SysML v2 metaclass has this rule? “A(n) ____ that is the entry, do, or exit Action of a StateDefinition or StateUsage must redefine the entryAction, doAct…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#177** Which SysML v2 metaclass is described as follows? “A(n) ____ is an ActionUsage that does not have any inherent behavior but provides constraints on incoming and…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#179** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize the ActionUsage Actions::Action::control from the Systems Model Librar…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#180** Which SysML v2 metaclass has this rule? “All incoming Successions to a(n) ____ must have a target multiplicity of 1..1.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#181** Which SysML v2 metaclass is described as follows? “A(n) ____ is a ControlNode that makes a selection from its outgoing Successions.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#183** Which SysML v2 metaclass has this rule? “All outgoing Successions from a(n) ____ must subset the inherited outgoingHBLink feature of the ____.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#184** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize the ActionUsage Actions::Action::decisions from the Systems Model Libr…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#185** Which SysML v2 metaclass is described as follows? “A(n) ____ is a ControlNode that must be followed by successor Actions as given by all its outgoing Succession…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#187** Which SysML v2 metaclass has this rule? “A(n) ____ may have at most one incoming Succession.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#188** Which SysML v2 metaclass is described as follows? “A(n) ____ is a ControlNode that waits for the completion of all the predecessor Actions given by incoming Suc…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#190** Which SysML v2 metaclass has this rule? “A(n) ____ may have at most one outgoing Succession.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#191** Which SysML v2 metaclass is described as follows? “A(n) ____ is a ControlNode that asserts the merging of its incoming Successions. A(n) ____ may have at most o…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#193** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize the ActionUsage Actions::Action::merges from the Systems Model Library…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#194** Which SysML v2 metaclass has this rule? “All incoming Successions to a(n) ____ must have a source multiplicity of 0..1.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#196** Which SysML v2 metaclass has this rule? “If a(n) ____ has an ownedReferenceSubsetting, then the featureTarget of the referencedFeature must be an ActionUsage.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#197** Which SysML v2 metaclass is described as follows? “A(n) ____ is an ActionUsage that directly or indirectly specializes the ActionDefinition TerminateAction from…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#201** Which SysML v2 metaclass has this rule? “The terminatedOccurrenceArgument of a(n) ____ is its first argument.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#204** Which SysML v2 metaclass has this rule? “If a(n) ____ has an ownedReferenceSubsetting, then the featureTarget of the referencedFeature must be a StateUsage.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#205** Which SysML v2 metaclass is described as follows? “A(n) ____ indicates whether the action of a StateSubactionMembership is an entry, do or exit action.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#206** Which SysML v2 metaclass is described as follows? “A(n) ____ is a FeatureMembership for an entry, do or exit ActionUsage of a StateDefinition or StateUsage.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#213** Which SysML v2 metaclass has this rule? “The doAction of a(n) ____ is the action of the owned StateSubactionMembership with kind = do.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#214** Which SysML v2 metaclass has this rule? “The entryAction of a(n) ____ is the action of the owned StateSubactionMembership with kind = entry.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#221** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize the ____ States::stateActions from the Systems Model Library.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#223** Which SysML v2 metaclass is described as follows? “A(n) ____ is a FeatureMembership for a trigger, guard or effect of a TransitionUsage, whose transitionFeature…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#226** Which SysML v2 metaclass has this rule? “The owningType of a(n) ____ must be a TransitionUsage.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#231** Which SysML v2 metaclass has this rule? “If a(n) ____ has a triggerAction, then the payload parameter of the ____ subsets the Feature chain of the triggerAction…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#232** Which SysML v2 metaclass has this rule? “A(n) ____ must have an ownedMember that is a BindingConnector between its source and its first input parameter (which r…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#233** Which SysML v2 metaclass is described as follows? “A(n) ____ is an ActionDefinition that also defines a Function producing a result.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#236** Which SysML v2 metaclass has this rule? “The calculations of a(n) ____ are those of its actions that are CalculationUsages.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#237** Which SysML v2 metaclass is described as follows? “A(n) ____ is an ActionUsage that is also an Expression, and, so, is typed by a Function. Nominally, if the ty…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#239** Which property of CalculationUsage is described as: “The Function that is the type of this CalculationUsage. Nominally, this would be a(n) ____, but a kernel Fu…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#242** Which SysML v2 metaclass has this rule? “If a(n) ____ has no ownedReferenceSubsetting, then its assertedConstraint is the ____ itself. Otherwise, the assertedCo…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#243** Which SysML v2 metaclass has this rule? “If a(n) ____ has an ownedReferenceSubsetting, then the featureTarget of its referencedFeature must be a ConstraintUsage…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#244** Which SysML v2 metaclass is described as follows? “A(n) ____ is an OccurrenceDefinition that is also a Predicate that defines a constraint that may be asserted …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#246** Which SysML v2 metaclass is described as follows? “A(n) ____ is an OccurrenceUsage that is also a BooleanExpression, and, so, is typed by a Predicate. Nominally…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#248** Which property of ConstraintUsage is described as: “The (single) Predicate that is the type of this ConstraintUsage. Nominally, this will be a(n) ____, but othe…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#249** Which SysML v2 metaclass has this rule? “A(n) ____ whose owningFeatureMembership is a RequirementConstraintMembership must directly or indirectly specialize on …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#250** Which SysML v2 metaclass has this rule? “A(n) ____ must directly or indirectly specialize the base ____ Constraints::constraintChecks from the Systems Model Lib…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#251** Which SysML v2 metaclass is described as follows? “A(n) ____ is a ParameterMembership that identifies a PartUsage as an actor parameter, which specifies a role …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#253** Which SysML v2 metaclass is described as follows? “A(n) ____ indicates whether a ConstraintUsage is an assumption or a requirement in a RequirementDefinition or…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#254** Which SysML v2 metaclass is described as follows? “A(n) ____ is a FeatureMembership for an assumed or required ConstraintUsage of a RequirementDefinition or Req…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#256** Which SysML v2 metaclass has this rule? “The ownedConstraint of a(n) ____ must be composite.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#257** Which SysML v2 metaclass has this rule? “The owningType of a(n) ____ must be a RequirementDefinition or a RequirementUsage.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#258** Which SysML v2 metaclass is described as follows? “A(n) ____ is a ConstraintDefinition that defines a requirement used in the context of a specification as a co…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#267** Which SysML v2 metaclass has this rule? “The actorParameters of a(n) ____ are the ownedActorParameters of the ActorMemberships of the ____.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#268** Which SysML v2 metaclass has this rule? “The assumedConstraints of a(n) ____ are the ownedConstraints of the RequirementConstraintMemberships of the ____ with k…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#269** Which SysML v2 metaclass is described as follows? “A(n) ____ is a Usage of a RequirementDefinition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#279** Which SysML v2 metaclass has this rule? “A(n) ____ whose owningFeatureMembership is a ObjectiveMembership must redefine the objectiveRequirement of each CaseDef…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#280** Which SysML v2 metaclass has this rule? “A(n) ____ whose owningFeatureMembership is a RequirementVerificationMembership must directly or indirectly specialize t…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#281** Which SysML v2 metaclass is described as follows? “A(n) ____ is an AssertConstraintUsage that asserts, by default, that a satisfied RequirementUsage is true for…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#283** Which SysML v2 metaclass has this rule? “If a(n) ____ is negated, then it must directly or indirectly specialize the RequirementUsage Requirements::notSatisfied…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#284** Which SysML v2 metaclass has this rule? “The satisfyingFeature of a(n) ____ is the Feature to which the subjectParameter is bound.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#285** Which SysML v2 metaclass is described as follows? “A(n) ____ is a ParameterMembership that indicates that its ownedSubjectParameter is the subject of its owning…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#287** Which SysML v2 metaclass is described as follows? “A(n) ____ is a FeatureMembership that indicates that its ownedObjectiveRequirement is the objective Requireme…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#289** Which SysML v2 metaclass has this rule? “The owningType of a(n) ____ must be a CaseDefinition or CaseUsage.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#290** Which SysML v2 metaclass is described as follows? “A(n) ____ is a CaseDefinition for the case of carrying out an analysis.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#293** Which SysML v2 metaclass has this rule? “The resultExpression of a(n) ____ is the ownedResultExpression of its ResultExpressionMembership, if any.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#294** Which SysML v2 metaclass is described as follows? “A(n) ____ is a Usage of an AnalysisCaseDefinition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#299** Which SysML v2 metaclass has this rule? “The resultExpression of a(n) ____ is the ownedResultExpression of its ResultExpressionMembership, if any.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#300** Which SysML v2 metaclass is described as follows? “A(n) ____ is a RequirementConstraintMembership used in the objective of a VerificationCase to identify a Requ…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#302** Which SysML v2 metaclass has this rule? “The owningType of a(n) ____ must a RequirementUsage that is owned by an ObjectiveMembership.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#303** Which SysML v2 metaclass is described as follows? “A(n) ____ is a CaseDefinition for the purpose of verification of the subject of the case against its requirem…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#306** Which SysML v2 metaclass has this rule? “The verifiedRequirements of a(n) ____ are the verifiedRequirements of its RequirementVerificationMemberships.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#307** Which SysML v2 metaclass is described as follows? “A(n) ____ is a Usage of a VerificationCaseDefinition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#312** Which SysML v2 metaclass has this rule? “The verifiedRequirements of a(n) ____ are the verifiedRequirements of its RequirementVerificationMemberships.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#314** Which SysML v2 metaclass has this rule? “If a(n) ____ has an ownedReferenceSubsetting, then the featureTarget of the referencedFeature must be a UseCaseUsage.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#315** Which SysML v2 metaclass is described as follows? “A(n) ____ is a CaseDefinition that specifies a set of actions performed by its subject, in interaction with o…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#318** Which SysML v2 metaclass has this rule? “The includedUseCases of a(n) ____ are the useCaseIncludeds of the IncludeUseCaseUsages owned by the ____.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#319** Which SysML v2 metaclass is described as follows? “A(n) ____ is a Usage of a UseCaseDefinition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#324** Which SysML v2 metaclass has this rule? “The includedUseCases of a(n) ____ are the useCaseIncludeds of the IncludeUseCaseUsages owned by the ____.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#325** Which SysML v2 metaclass is described as follows? “A(n) ____ is an ItemDefinition that is also a Metaclass.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#327** Which SysML v2 metaclass is described as follows? “A(n) ____ is a Usage and a MetadataFeature, used to annotate other Elements in a system model with metadata. …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#330** Complete the SysML v2 statement: “A(n) ____ is one that can be lexically distinguished in itself from other parts of the textual notation.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#331** Complete the SysML v2 statement: “A(n) ____ is a sequence of two text characters starting with a backslash as an escape character, which actually denotes only a…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#332** Complete the SysML v2 statement: “A(n) ____ is a kind of element that relates two or more other elements.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#333** Complete the SysML v2 statement: “A(n) ____ is a kind of relationship between any number of client (source) and supplier (target) elements.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#334** Complete the SysML v2 statement: “A(n) ____ is declared textually using the keyword ____.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#335** Complete the SysML v2 statement: “A(n) ____ is a relationship between an annotating element and an annotated element that is being described.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#336** Complete the SysML v2 statement: “A(n) ____ is one kind of annotating element that is used to provide textual descriptions about other elements.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#337** Complete the SysML v2 statement: “A(n) ____ is an annotating element whose textual body provides a representation of the annotated element in a specifically nam…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#338** Complete the SysML v2 statement: “A(n) ____ is a kind of element that can contain other elements and provide names for them.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#339** Complete the SysML v2 statement: “A(n) ____ is a kind of namespace that is used solely as a container for other elements to organize the model.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#340** Complete the SysML v2 statement: “A(n) ____ is a non-owning membership of the element in a namespace, which may or may not be the same namespace that owns the e…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#341** Complete the SysML v2 statement: “A(n) ____ is the same as private, unless the importing namespace is a definition or usage, in which case the imported membersh…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#342** Complete the SysML v2 statement: “A(n) ____ is a Booleanvalued, model-level evaluable expression (see [KerML. 7.4.9]) declared using the keyword filter followed…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#343** Complete the SysML v2 statement: “A(n) ____ is a namespace that has no owner.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#344** Complete the SysML v2 statement: “A(n) ____ is a usage of a definition element in a certain context.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#345** Complete the SysML v2 statement: “A(n) ____ is declared using a keyword specific to the kind of ____ (e.g., item, part, action, etc.) followed by the keyword de…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#346** Complete the SysML v2 statement: “A(n) ____ is declared using a keyword specific to the kind of ____ (e.g., item, part, action, etc.).”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#347** Complete the SysML v2 statement: “A(n) ____ is a usage that is declared without any kind keyword.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#348** Complete the SysML v2 statement: “A(n) ____ is a textual notation specified as a sequence of two or more qualified names separated by dot (.) symbols.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#349** Complete the SysML v2 statement: “A(n) ____ is a usage of an attribute definition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#350** Complete the SysML v2 statement: “A(n) ____ is always referential and any nested features of an attribute definition or usage must also be referential (see also…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#351** Complete the SysML v2 statement: “A(n) ____ is a specialized kind of attribute definition that further restricts the values of the data type to a discrete set o…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#352** Complete the SysML v2 statement: “A(n) ____ is declared as described in 7.6.2 , using the kind keyword attribute.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#353** Complete the SysML v2 statement: “A(n) ____ is always referential, whether or not the ref keyword (see 7.6.3 ) is used explicitly in its declaration.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#354** Complete the SysML v2 statement: “A(n) ____ is a kind of attribute definition (see 7.7 ) whose instances are limited to specific set of enumerated values.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#355** Complete the SysML v2 statement: “A(n) ____ is an attribute usage that is required to have a single definition that is an enumeration definition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#356** Complete the SysML v2 statement: “A(n) ____ is declared as described in 7.6.2 , using the kind keyword enum, with the additional restrictions described below.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#357** Complete the SysML v2 statement: “A(n) ____ is declared as described in 7.6.3 , using the kind keyword enum.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#358** Complete the SysML v2 statement: “A(n) ____ is always considered to be a variation and its enumerated values are its variants.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#359** Complete the SysML v2 statement: “A(n) ____ is a usage of an occurrence definition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#360** Complete the SysML v2 statement: “A(n) ____ is a kind of occurrence definition (see 7.9 ) that defines a class of identifiable objects that may be acted on over…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#361** Complete the SysML v2 statement: “A(n) ____ is a usage of one or more item definitions.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#362** Complete the SysML v2 statement: “A(n) ____ is a kind of item definition (see 7.10 ) and, as such, defines a class of part objects that are occurrences with tem…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#363** Complete the SysML v2 statement: “A(n) ____ is a kind of item usage that is a usage of one or more part definitions, but may also be a usage of item definitions…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#364** Complete the SysML v2 statement: “A(n) ____ is a kind of occurrence definition (see 7.9 ) that defines a connection point to enable interactions between occurre…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#365** Complete the SysML v2 statement: “A(n) ____ is a kind of occurrence usage definition that is a usage of a port definition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#366** Complete the SysML v2 statement: “A(n) ____ is a usage of a conjugated port definition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#367** Complete the SysML v2 statement: “A(n) ____ is a shorthand for declaring a port usage defined by a conjugated port definition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#368** Complete the SysML v2 statement: “A(n) ____ is a part usage (see 7.11 ) that is a usage of a connection definition, connecting usage elements such as item and p…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#369** Complete the SysML v2 statement: “A(n) ____ is a binary connection that requires its two related usages to have the same values.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#370** Complete the SysML v2 statement: “A(n) ____ is a shorthand for initializing or binding a usage to the result of an expression (see 7.19 ) as part of the declara…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#371** Complete the SysML v2 statement: “A(n) ____ is a binary connection that requires its two related usages to have values that are occurrences that happen complete…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#372** Complete the SysML v2 statement: “A(n) ____ is one that has exactly two end features.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#373** Complete the SysML v2 statement: “A(n) ____ is a relationship between an owning usage and a value expression, whose result provides values for the feature.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#374** Complete the SysML v2 statement: “A(n) ____ is declared similarly to the above, but with the keyword default preceding the symbol = or :=, depending on whether …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#375** Complete the SysML v2 statement: “A(n) ____ is a kind of connection definition (see 7.13 ) whose ends are restricted to be port definitions (see 7.12 ).”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#376** Complete the SysML v2 statement: “A(n) ____ is a kind of connection that is usage of an interface definition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#377** Complete the SysML v2 statement: “A(n) ____ is declared like a connection definition or usage (see 7.13.2 ), but using the kind keyword interface.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#378** Complete the SysML v2 statement: “A(n) ____ is a connection definition (see 7.13 ) that specifies that a target element is responsible for realizing some or all…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#379** Complete the SysML v2 statement: “A(n) ____ is a usage of one or more allocation definitions.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#380** Complete the SysML v2 statement: “A(n) ____ is declared like a connection definition or usage (see 7.13.2 ), but using the kind keyword allocation.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#381** Complete the SysML v2 statement: “A(n) ____ is a binary relationship between two ends, the first of which is the source, from which the payload comes, and the s…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#382** Complete the SysML v2 statement: “A(n) ____ is an action usage (see 7.17 ) that is a usage of a flow definition, connecting usage elements such as part and acti…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#383** Complete the SysML v2 statement: “A(n) ____ is declared like a regular connection definition (see 7.13.2 ), but using the kind keyword flow.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#384** Complete the SysML v2 statement: “A(n) ____ is declared like a regular connection usage (see 7.13.2 ), but using one of the kind keywords message, flow, or succ…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#385** Complete the SysML v2 statement: “A(n) ____ is always binary, having exactly two end features.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#386** Complete the SysML v2 statement: “A(n) ____ is declared as a message using the kind keyword message rather than flow.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#387** Complete the SysML v2 statement: “A(n) ____ is always abstract (whether or not the abstract keyword is included explicitly in its declaration).”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#388** Complete the SysML v2 statement: “A(n) ____ is declared as a streaming flow using the kind keyword flow.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#389** Complete the SysML v2 statement: “A(n) ____ is a kind of occurrence usage that is a usage of one or more action definitions.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#390** Complete the SysML v2 statement: “A(n) ____ is a special syntactic notation for an action usage whose definition is a concrete specialization of the abstract ac…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#391** Complete the SysML v2 statement: “A(n) ____ is declared like a normal action usage (see 7.17.2 ), but using one of the keywords shown in Table 16 instead of the…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#392** Complete the SysML v2 statement: “A(n) ____ is always composite, so the ref keyword is never used in a(n) ____ declaration.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#393** Complete the SysML v2 statement: “A(n) ____ is declared as an action usage (see 7.17.2 ) but using the kind keyword perform action instead of just action.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#394** Complete the SysML v2 statement: “A(n) ____ is a kind of event occurrence usage (see 7.9.5 ) for which the event occurrence is an action usage, known as the per…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#395** Complete the SysML v2 statement: “A(n) ____ is declared as an action usage (see 7.17.2 ) implicitly defined by the action definition AcceptAction from the Actio…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#396** Complete the SysML v2 statement: “A(n) ____ is declared as an action usage (see 7.17.2 ) implicitly defined by the action definition TerminateAction from the Ac…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#397** Complete the SysML v2 statement: “A(n) ____ is a usage of a state definition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#398** Complete the SysML v2 statement: “A(n) ____ is a state usage that specifies that a state is exhibited by the owner of the ____.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#399** Complete the SysML v2 statement: “A(n) ____ is declared as an action definition or usage (see 7.17.2 ), but using the keyword state instead of action.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#400** Complete the SysML v2 statement: “A(n) ____ is declared as a state usage (see 7.18.2 ) but using the kind keyword exhibit state instead of just state.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#401** Complete the SysML v2 statement: “A(n) ____ is a kind of perform action usage (see 7.17.6 ) for which the action usage is a state usage, known as the exhibited …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#402** Complete the SysML v2 statement: “A(n) ____ is an action usage that is a usage of a calculation definition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#403** Complete the SysML v2 statement: “A(n) ____ is declared as an action definition or usage (see 7.17.2 ), but using the keyword calc instead of action.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#404** Complete the SysML v2 statement: “A(n) ____ is an occurrence usage that is the usage of a constraint definition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#405** Complete the SysML v2 statement: “A(n) ____ is a feature of another definition or usage may also directly reference features of its containing context, in which…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#406** Complete the SysML v2 statement: “A(n) ____ is declared like a regular constraint usage (see 8.4.16.2 ), except using the kind keyword assert constraint instead…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#407** Complete the SysML v2 statement: “A(n) ____ is a kind of constraint usage (see 7.20 ) that is a usage of a requirement definition in some context.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#408** Complete the SysML v2 statement: “A(n) ____ is a kind of requirement definition that represents a stakeholder concern.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#409** Complete the SysML v2 statement: “A(n) ____ is a kind of requirement usage that is a usage of a concern definition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#410** Complete the SysML v2 statement: “A(n) ____ is a kind of requirement that frames certain stakeholder concerns to be addressed by one more more views satisfying …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#411** Complete the SysML v2 statement: “A(n) ____ is a kind of assert constraint usage (see 7.20 ) that asserts that a requirement is satisfied when a given feature i…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#412** Complete the SysML v2 statement: “A(n) ____ is declared as a kind of constraint definition or usage (see 7.20.2 ), using the kind keyword requirement.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#413** Complete the SysML v2 statement: “A(n) ____ is always an in parameter, so it is not necessary to declare it with an explicit direction.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#414** Complete the SysML v2 statement: “A(n) ____ is declared as a requirement usage (see 7.21.2 ), using the kind keyword satisfy requirement.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#415** Complete the SysML v2 statement: “A(n) ____ is a kind of assert constraint usage (see 7.20.3 ).”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#416** Complete the SysML v2 statement: “A(n) ____ is declared as a case definition or usage (see 7.22.2 ), using the kind keyword analysis.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#417** Complete the SysML v2 statement: “A(n) ____ is declared as a case definition or usage (see 7.22.2 ), using the kind keyword verification.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#418** Complete the SysML v2 statement: “A(n) ____ is a subrequirement of the objective that is indicated by prefixing a requirement usage declaration with the keyword…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#419** Complete the SysML v2 statement: “A(n) ____ is a kind of case definition (see 7.22 ) that specifies the required behavior of its subject relative to one or more…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#420** Complete the SysML v2 statement: “A(n) ____ is a case usage that is a usage of a use case.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#421** Complete the SysML v2 statement: “A(n) ____ is a use case usage that is also a kind of perform action usage (see 7.17 ).”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#422** Complete the SysML v2 statement: “A(n) ____ is declared as a case definition or usage (see 7.22.2 ), using the kind keyword use case.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#423** Complete the SysML v2 statement: “A(n) ____ is declared as a use case usage (see 7.25.2 ) using the kind keyword include use case instead of just use case.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#424** Complete the SysML v2 statement: “A(n) ____ is a kind of perform action usage (see 7.17.6 ) for which the action usage is a use case usage, known as the include…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#425** Complete the SysML v2 statement: “A(n) ____ is a kind of annotating element (see 7.4 ) that allows for the definition of structured metadata with modeler-specif…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#426** Complete the SysML v2 statement: “A(n) ____ is defined by a single metadata definition.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#427** Complete the SysML v2 statement: “A(n) ____ is declared like an item usage (see 7.10 ) using the keyword metadata (or the symbol @) followed by the keyword defi…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#433** Which SysML v2 textual notation declares an attribute definition?  
  removed: self-referential: The question’s wording (“attribute”) appears only in the right answer.
- **#435** Which SysML v2 textual notation declares an attribute usage typed by MassValue?  
  removed: self-referential: The question’s wording (“attribute”, “massvalue”) appears only in the right answer.
- **#437** Which SysML v2 textual notation declares an enumeration definition with enumerated values red and green?  
  removed: self-referential: The question’s wording (“green”) appears only in the right answer.
- **#439** Which SysML v2 textual notation declares an occurrence definition (something that exists in time)?  
  removed: self-referential: The question’s wording (“occurrence”) appears only in the right answer.
- **#441** Which SysML v2 textual notation declares an individual definition, representing one specific individual?  
  removed: self-referential: The question’s wording (“individual”) appears only in the right answer.
- **#443** Which SysML v2 textual notation declares a snapshot: a portion of an occurrence at a single instant?  
  removed: self-referential: The question’s wording (“snapshot”) appears only in the right answer.
- **#447** Which SysML v2 textual notation declares a package, a namespace used to organise elements?  
  removed: self-referential: The question’s wording (“package”) appears only in the right answer.
- **#451** Which SysML v2 textual notation recursively imports all members of Vehicles and of its nested namespaces?  
  removed: self-referential: The question’s wording (“vehicles”) appears only in the right answer.
- **#455** Which SysML v2 textual notation declares an alias: another name for an existing element in this namespace?  
  removed: self-referential: The question’s wording (“alias”) appears only in the right answer.
- **#459** Which SysML v2 textual notation declares a dependency in which a (client) depends on b (supplier)?  
  removed: self-referential: The question’s wording (“dependency”) appears only in the right answer.
- **#465** Which SysML v2 textual notation declares a comment explicitly annotating the element engine?  
  removed: self-referential: The question’s wording (“comment”, “engine”) appears only in the right answer.
- **#467** Which SysML v2 textual notation declares that SportsCar specialises (subclassifies) Car?  
  removed: self-referential: The question’s wording (“sportscar”) appears only in the right answer.
- **#469** Which SysML v2 textual notation declares that frontWheel subsets the usage wheels?  
  removed: self-referential: The question’s wording (“frontwheel”, “wheels”) appears only in the right answer.
- **#479** Which SysML v2 textual notation declares an abstract definition that cannot be directly instantiated?  
  removed: self-referential: The question’s wording (“abstract”) appears only in the right answer.
- **#482** What does this SysML v2 expression denote? vehicle.engine.mass  
  corrected: “part vehicle.engine.mass” is not valid SysML v2; the feature chain is shown on its own.
- **#483** Which SysML v2 text is a feature chain navigating from vehicle through engine to mass?  
  corrected: Corrected invalid syntax.
- **#485** Which SysML v2 textual notation declares an attribute with an initial (default) value?  
  removed: self-referential: The question’s wording (“attribute”) appears only in the right answer.
- **#487** Which SysML v2 textual notation declares an attribute bound to a fixed value?  
  removed: self-referential: The question’s wording (“attribute”) appears only in the right answer.
- **#495** Which SysML v2 textual notation declares a port usage typed by the conjugate of FuelPort, reversing directions?  
  removed: self-referential: The question’s wording (“port”, “fuelport”) appears only in the right answer.
- **#497** Which SysML v2 textual notation declares a connection definition with two ends?  
  removed: self-referential: The question’s wording (“connection”) appears only in the right answer.
- **#507** Which SysML v2 textual notation declares an allocation definition?  
  removed: self-referential: The question’s wording (“allocation”) appears only in the right answer.
- **#515** Which SysML v2 textual notation declares a message: a flow saying that some transfer of a payload happens between source and target, without saying how?  
  removed: self-referential: The question’s wording (“message”) appears only in the right answer.
- **#519** Which SysML v2 textual notation declares an action usage?  
  removed: self-referential: The question’s wording (“action”) appears only in the right answer.
- **#525** Which SysML v2 textual notation declares a fork node with concurrent successors?  
  removed: self-referential: The question’s wording (“fork”) appears only in the right answer.
- **#527** Which SysML v2 textual notation declares a join node that waits for all incoming successions?  
  removed: self-referential: The question’s wording (“join”) appears only in the right answer.
- **#531** Which SysML v2 textual notation declares a merge node?  
  removed: self-referential: The question’s wording (“merge”) appears only in the right answer.
- **#543** Which SysML v2 textual notation declares a state definition with an initial transition to off?  
  removed: self-referential: The question’s wording (“state”) appears only in the right answer.
- **#547** Which SysML v2 textual notation declares the do action performed while in a state?  
  removed: self-referential: The question’s wording (“action”) appears only in the right answer.
- **#555** Which SysML v2 textual notation declares a state with concurrent (parallel) substates?  
  removed: self-referential: The question’s wording (“state”, “parallel”) appears only in the right answer.
- **#557** Which SysML v2 textual notation declares an exhibit state usage: the containing part exhibits this state behaviour?  
  removed: self-referential: The question’s wording (“exhibit”, “state”) appears only in the right answer.
- **#559** Which SysML v2 textual notation declares a calculation definition with a return result?  
  removed: self-referential: The question’s wording (“return”) appears only in the right answer.
- **#585** Which SysML v2 textual notation declares a metadata definition, a kind of item used to annotate model elements?  
  removed: self-referential: The question’s wording (“metadata”) appears only in the right answer.
- **#651** Which keywords introduce the behaviours a state performs on arrival, while active and on departure? (Choose 3.)  
  corrected: Stem contained two of the three answers.
- **#670** In this model, which usage of Drone is referential because of an explicit keyword? part def Drone { part rotors : Rotor[4]; part battery : Battery; ref part pil…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#671** In this model, which usages of Drone are composite? (Choose 2.) part def Drone { part rotors : Rotor[4]; part battery : Battery; ref part pilot : Pilot; attribu…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#672** In this model, how many Rotor values does each Drone have? part def Drone { part rotors : Rotor[4]; part battery : Battery; ref part pilot : Pilot; attribute ra…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#673** In this model, what is the multiplicity of battery? part def Drone { part rotors : Rotor[4]; part battery : Battery; ref part pilot : Pilot; attribute rating : …  
  tidied: Removed stray markup or metamodel noise from the text.
- **#688** In this model, which usage of Pump is referential because of an explicit keyword? part def Pump { part impellers : Impeller[4]; part motor : Motor; ref part ope…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#689** In this model, which usages of Pump are composite? (Choose 2.) part def Pump { part impellers : Impeller[4]; part motor : Motor; ref part operator : Operator; a…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#690** In this model, how many Impeller values does each Pump have? part def Pump { part impellers : Impeller[4]; part motor : Motor; ref part operator : Operator; att…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#691** In this model, what is the multiplicity of motor? part def Pump { part impellers : Impeller[4]; part motor : Motor; ref part operator : Operator; attribute rati…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#706** In this model, which usage of Rover is referential because of an explicit keyword? part def Rover { part wheels : Wheel[4]; part powerunit : PowerUnit; ref part…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#707** In this model, which usages of Rover are composite? (Choose 2.) part def Rover { part wheels : Wheel[4]; part powerunit : PowerUnit; ref part driver : Driver; a…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#708** In this model, how many Wheel values does each Rover have? part def Rover { part wheels : Wheel[4]; part powerunit : PowerUnit; ref part driver : Driver; attrib…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#709** In this model, what is the multiplicity of powerunit? part def Rover { part wheels : Wheel[4]; part powerunit : PowerUnit; ref part driver : Driver; attribute r…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#724** In this model, which usage of Lift is referential because of an explicit keyword? part def Lift { part cars : Car[4]; part winch : Winch; ref part passenger : P…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#725** In this model, which usages of Lift are composite? (Choose 2.) part def Lift { part cars : Car[4]; part winch : Winch; ref part passenger : Passenger; attribute…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#726** In this model, how many Car values does each Lift have? part def Lift { part cars : Car[4]; part winch : Winch; ref part passenger : Passenger; attribute rating…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#727** In this model, what is the multiplicity of winch? part def Lift { part cars : Car[4]; part winch : Winch; ref part passenger : Passenger; attribute rating : Mas…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#742** In this model, which usage of Boat is referential because of an explicit keyword? part def Boat { part propellers : Propeller[4]; part engine : Engine; ref part…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#743** In this model, which usages of Boat are composite? (Choose 2.) part def Boat { part propellers : Propeller[4]; part engine : Engine; ref part captain : Captain;…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#744** In this model, how many Propeller values does each Boat have? part def Boat { part propellers : Propeller[4]; part engine : Engine; ref part captain : Captain; …  
  tidied: Removed stray markup or metamodel noise from the text.
- **#745** In this model, what is the multiplicity of engine? part def Boat { part propellers : Propeller[4]; part engine : Engine; ref part captain : Captain; attribute r…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#760** In this model, which usage of Robot is referential because of an explicit keyword? part def Robot { part arms : Arm[4]; part controller : Controller; ref part t…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#761** In this model, which usages of Robot are composite? (Choose 2.) part def Robot { part arms : Arm[4]; part controller : Controller; ref part technician : Technic…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#762** In this model, how many Arm values does each Robot have? part def Robot { part arms : Arm[4]; part controller : Controller; ref part technician : Technician; at…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#763** In this model, what is the multiplicity of controller? part def Robot { part arms : Arm[4]; part controller : Controller; ref part technician : Technician; attr…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#778** In this model, which usage of Satellite is referential because of an explicit keyword? part def Satellite { part panels : Panel[4]; part transponder : Transpond…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#779** In this model, which usages of Satellite are composite? (Choose 2.) part def Satellite { part panels : Panel[4]; part transponder : Transponder; ref part ground…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#780** In this model, how many Panel values does each Satellite have? part def Satellite { part panels : Panel[4]; part transponder : Transponder; ref part groundstati…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#781** In this model, what is the multiplicity of transponder? part def Satellite { part panels : Panel[4]; part transponder : Transponder; ref part groundstation : Gr…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#796** In this model, which usage of Train is referential because of an explicit keyword? part def Train { part bogies : Bogie[4]; part traction : Traction; ref part d…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#797** In this model, which usages of Train are composite? (Choose 2.) part def Train { part bogies : Bogie[4]; part traction : Traction; ref part driver : Driver; att…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#798** In this model, how many Bogie values does each Train have? part def Train { part bogies : Bogie[4]; part traction : Traction; ref part driver : Driver; attribut…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#799** In this model, what is the multiplicity of traction? part def Train { part bogies : Bogie[4]; part traction : Traction; ref part driver : Driver; attribute rati…  
  tidied: Removed stray markup or metamodel noise from the text.
- **#871** Which KerML metaclass has this rule? “A(n) ____ isLibraryElement if libraryNamespace() is not null.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#872** Which KerML metaclass has this rule? “The name of a(n) ____ is given by the result of the effectiveName() operation.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#879** Which KerML metaclass, underlying SysML v2, is described as follows? “A(n) ____ is a Relationship that indicates that one or more client Elements require one mo…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#883** Which KerML metaclass, underlying SysML v2, is described as follows? “A(n) ____ is an Element that provides additional description of or metadata on some other …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#889** Which KerML metaclass has this rule? “The annotations of a(n) ____ are its owningAnnotatingRelationship (if any) followed by all its ownedAnnotatingRelationship…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#890** Which KerML metaclass has this rule? “The ownedAnnotatingRelationships of a(n) ____ are its ownedRelationships that are Annotations, for which the ____ is not t…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#891** Which KerML metaclass, underlying SysML v2, is described as follows? “A(n) ____ is a Relationship between an AnnotatingElement and the Element that is annotated…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#896** Which KerML metaclass has this rule? “The ownedAnnotatingElement of a(n) ____ is the first ownedRelatedElement that is an AnnotatingElement, if any.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#897** Which KerML metaclass has this rule? “A(n) ____ owns its annotatingElement if and only if it is owned by its annotatedElement.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#898** Which KerML metaclass, underlying SysML v2, is described as follows? “A(n) ____ is an AnnotatingElement whose body in some way describes its annotatedElements.”…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#904** Which KerML metaclass, underlying SysML v2, is described as follows? “A(n) ____ is an Relationship between its importOwningNamespace and either a Membership (fo…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#909** Which KerML metaclass, underlying SysML v2, is described as follows? “A(n) ____ is an Import that imports its importedMembership into the importOwningNamespace.…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#918** Which KerML metaclass has this rule? “The members of a(n) ____ are the memberElements of all its memberships.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#919** Which KerML metaclass has this rule? “The ownedImports of a(n) ____ are all its ownedRelationships that are Imports.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#920** Which KerML metaclass, underlying SysML v2, is described as follows? “A(n) ____ is an Import that imports Memberships from its importedNamespace into the import…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#923** Which KerML metaclass, underlying SysML v2, is described as follows? “A(n) ____ is a Membership that owns its memberElement as a ownedRelatedElement. The ownedM…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#927** Which KerML metaclass has this rule? “The ownedMemberShortName of a(n) ____ is the shortName of its ownedMemberElement.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#931** Which KerML metaclass, underlying SysML v2, is described as follows? “A(n) ____ is a Relationship between Types asserted to have interpretations that are not sh…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#940** Which KerML metaclass has this rule? “If the owningType of a(n) ____ is a Feature, then the ____ must have the same featuringTypes as that Feature. Otherwise, i…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#951** Which property of the KerML metaclass Type is described as: “An ownedMember of this Type that is a(n) ____, which constraints the cardinality of the Type. If th…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#963** Which KerML metaclass has this rule? “The differencingTypes of a(n) ____ are the differencingTypes of its ownedDifferencings, in the same order.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#964** Which KerML metaclass has this rule? “The directedFeatures of a(n) ____ are those features for which the direction is non-null.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#967** Which KerML metaclass has this rule? “If a(n) ____ has a multiplicity, then the multiplicity must have no featuringTypes (meaning that its domain is implicitly …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#988** Which KerML metaclass has this rule? “If a(n) ____ has an ownedTyping relationship to a DataType, then it must directly or indirectly specialize Base::dataValue…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#989** Which KerML metaclass has this rule? “If a(n) ____ has isEnd = true and an owningType that is not empty, then, for each direct supertype of its owningType, it m…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#997** Which KerML metaclass has this rule? “If the redefinedFeature of a(n) ____ has isEnd = true, then the redefiningFeature must have isEnd = true.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#998** Which KerML metaclass has this rule? “The redefiningFeature of a(n) ____ must have at least one featuringType that is not also a featuringType of the redefinedF…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1004** Which KerML metaclass has this rule? “If the subsettedFeature of a(n) ____ has isUnique = true, then the subsettingFeature must have isUnique = true.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1005** Which KerML metaclass, underlying SysML v2, is described as follows? “A(n) ____ is a Featuring Relationship in which the featureOfType is the source and the fea…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1010** Complete the KerML statement: “A(n) ____ is one that can be lexically distinguished in itself from other parts of the notation.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1011** Complete the KerML statement: “A(n) ____ is a sequence of two text characters starting with a backslash as an escape character, which actually denotes only a si…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1012** Complete the KerML statement: “A(n) ____ is a binary relationship in which one related element is the source and one is the target.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1013** Complete the KerML statement: “A(n) ____ is a kind of relationship between any number of client (source) and supplier (target) elements.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1014** Complete the KerML statement: “A(n) ____ is declared using the keyword ____, optionally followed by a short name and/or name (see 7.2.2 ).”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1015** Complete the KerML statement: “A(n) ____ is an annotating element with a textual body that in some way describes its annotated element.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1016** Complete the KerML statement: “A(n) ____ is always an owned element of its documented element.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1017** Complete the KerML statement: “A(n) ____ is an annotating element whose textual body represents its annotated element (known in this case as the represented ele…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1018** Complete the KerML statement: “A(n) ____ is used in the KerML textual concrete syntax to identify an element that is being referred to in the representation of …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1019** Complete the KerML statement: “A(n) ____ is a non-owning membership of the element in a namespace, which may or may not be the same namespace that owns the elem…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1020** Complete the KerML statement: “A(n) ____ is a namespace that has no owner.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1021** Complete the KerML statement: “A(n) ____ is a relationship between the importing namespace and a single membership, which becomes an imported membership of the …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1022** Complete the KerML statement: “A(n) ____ is a relationship between the importing namespace and an imported namespace, in which all visible memberships of the im…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1023** Complete the KerML statement: “A(n) ____ is the most general kind of model element that classifies things (see 8.2.4.1.1 ).”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1024** Complete the KerML statement: “A(n) ____ is declared using the keyword ____, optionally followed by a short name and/or name.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1025** Complete the KerML statement: “A(n) ____ is declared using the keyword specialization, optionally followed by a short name and/or a name.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1026** Complete the KerML statement: “A(n) ____ is declared using the keyword conjugation, followed by a short name and/or a name.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1027** Complete the KerML statement: “A(n) ____ is an owned relationship of a type ( 7.2.2 ) that is a conjugation relationship, for which the type is the conjugated t…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1028** Complete the KerML statement: “A(n) ____ is declared using the keyword disjoining, optionally followed by a short name and/or a name.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1029** Complete the KerML statement: “A(n) ____ is an owned relationship of the type (see 7.2.2 ) that is a disjoining relationship.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1030** Complete the KerML statement: “A(n) ____ is a relationship between a type and a feature that is a kind of owning membership that also implies type featuring (se…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1031** Complete the KerML statement: “A(n) ____ is declared within the body of a type is normally an owned feature of that type, so it automatically has that type as a…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1032** Complete the KerML statement: “A ____ is declared using the keyword specialization, optionally followed by a short name and/or a name.”  
  removed: ambiguous: Two options fit the same blanked wording. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1033** Complete the KerML statement: “A(n) ____ is declared using the keyword specialization, optionally followed by a short name and/or a name.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1034** Complete the KerML statement: “A(n) ____ is a feature typing that is an owned relationship of its type feature.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1035** Complete the KerML statement: “A(n) ____ is declared using the keyword specialization, optionally followed by a short name and/or a name.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1036** Complete the KerML statement: “A(n) ____ is a subsetting that is an owned relationship of the subsetting feature.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1037** Complete the KerML statement: “A(n) ____ is declared using the keyword specialization, optionally followed by a short name and/or a name.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1038** Complete the KerML statement: “A(n) ____ is a redefinition that is an owned relationship of its redefining feature.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1039** Complete the KerML statement: “A(n) ____ is declared using the keyword inverting, optionally followed by a short name and/or a name.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1040** Complete the KerML statement: “A(n) ____ is a feature inverting that is an owned relationship of its first feature.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1041** Complete the KerML statement: “A(n) ____ is declared using the keyword featuring, optionally followed by a short name and/or a name, and the keyword of.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1042** Complete the KerML statement: “A(n) ____ is a type featuring that is an owned relationship of the featured feature.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.

### UML 2 (OCUP 2)

- **#2** On a UML diagram you see a rectangle with the keyword «interface». What does it represent?  
  removed: self-referential: The symbol’s keyword «interface» names the answer.
- **#3** How is an interface shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «interface», which is the element’s own name.
- **#36** On a UML diagram you see a rectangle with the keyword «enumeration» listing literals. What does it represent?  
  removed: self-referential: The symbol’s keyword «enumeration» names the answer.
- **#37** How is an enumeration shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «enumeration», which is the element’s own name.
- **#38** On a UML diagram you see a rectangle with the keyword «dataType». What does it represent?  
  removed: self-referential: The symbol’s keyword «dataType» names the answer.
- **#39** How is a data type shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «dataType», which is the element’s own name.
- **#40** On a UML diagram you see a rectangle with the keyword «primitive». What does it represent?  
  removed: self-referential: The symbol’s keyword «primitive» names the answer.
- **#41** How is a primitive type shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «primitive», which is the element’s own name.
- **#42** On a UML diagram you see a rectangle with the keyword «signal». What does it represent?  
  removed: self-referential: The symbol’s keyword «signal» names the answer.
- **#43** How is a signal shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «signal», which is the element’s own name.
- **#57** How is a public package import shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «import», which is the element’s own name.
- **#60** On a UML diagram you see a dashed arrow labelled «merge» between packages. What does it represent?  
  removed: self-referential: The symbol’s keyword «merge» names the answer.
- **#61** How is a package merge shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «merge», which is the element’s own name.
- **#98** On a UML diagram you see a rectangle with «datastore». What does it represent?  
  removed: self-referential: The symbol’s keyword «datastore» names the answer.
- **#99** How is a data store node shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «datastore», which is the element’s own name.
- **#156** On a UML diagram you see a dashed arrow labelled «include». What does it represent?  
  removed: self-referential: The symbol’s keyword «include» names the answer.
- **#157** How is an include shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «include», which is the element’s own name.
- **#158** On a UML diagram you see a dashed arrow labelled «extend» to the base use case. What does it represent?  
  removed: self-referential: The symbol’s keyword «extend» names the answer.
- **#159** How is an extend shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «extend», which is the element’s own name.
- **#160** On a UML diagram you see a rectangle with the keyword «component» or a component icon. What does it represent?  
  removed: self-referential: The symbol’s keyword «component» names the answer.
- **#161** How is a component shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «component», which is the element’s own name.
- **#176** On a UML diagram you see a rectangle with «artifact» or a document icon. What does it represent?  
  removed: self-referential: The symbol’s keyword «artifact» names the answer.
- **#177** How is an artifact shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «artifact», which is the element’s own name.
- **#178** On a UML diagram you see a dashed arrow labelled «deploy» from an artifact to a node. What does it represent?  
  removed: self-referential: The symbol’s keyword «deploy» names the answer.
- **#179** How is a deployment shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «deploy», which is the element’s own name.
- **#180** On a UML diagram you see a dashed arrow labelled «manifest». What does it represent?  
  removed: self-referential: The symbol’s keyword «manifest» names the answer.
- **#181** How is a manifestation shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «manifest», which is the element’s own name.
- **#182** On a UML diagram you see a dashed arrow labelled «flow». What does it represent?  
  removed: self-referential: The symbol’s keyword «flow» names the answer.
- **#183** How is an information flow shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «flow», which is the element’s own name.
- **#186** On a UML diagram you see a dashed arrow labelled «bind» with parameter substitutions. What does it represent?  
  removed: self-referential: The symbol’s keyword «bind» names the answer.
- **#187** How is a template binding shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «bind», which is the element’s own name.
- **#188** On a UML diagram you see a class-like rectangle labelled «stereotype». What does it represent?  
  removed: self-referential: The symbol’s keyword «stereotype» names the answer.
- **#189** How is a stereotype definition shown in UML notation?  
  removed: self-referential: Only the right answer carries the keyword «stereotype», which is the element’s own name.
- **#309** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is the specification of parameterized Behavior as the coordinated sequencing of subordinate units.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#310** A modeller needs an element that matches this description: “A(n) ____ is an abstract class for directed connections between two ActivityNodes.” Which UML metacl…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#311** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a FinalNode that terminates the execution of its owning Activity or StructuredActivityNode.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#314** A modeller needs an element that matches this description: “A(n) ____ is an ObjectNode for accepting values from the input Parameters or providing values to the…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#315** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a kind of ActivityGroup for identifying ActivityNodes that have some characteristic in common.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#316** A modeller needs an element that matches this description: “A(n) ____ is an ObjectNode for managing flows from multiple sources and targets.” Which UML metaclas…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#317** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an ActivityEdge traversed by control tokens or object tokens of control type, which are use to co…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#318** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an abstract ActivityNode that coordinates flows in an Activity.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#319** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a CentralBufferNode for persistent data.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#320** A modeller needs an element that matches this description: “A(n) ____ is a ControlNode that chooses between outgoing ActivityEdges for the routing of tokens.” W…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#321** A modeller needs an element that matches this description: “A(n) ____ is an abstract class for ActivityNodes whose execution may be controlled using ControlFlow…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#322** A modeller needs an element that matches this description: “A(n) ____ is an abstract ControlNode at which a flow in an Activity stops.” Which UML metaclass is i…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#323** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a FinalNode that terminates a flow by consuming the tokens offered to it.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#324** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a ControlNode that splits a flow into multiple concurrent flows.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#325** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a ControlNode that offers a single control token when initially enabled.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#326** A modeller needs an element that matches this description: “A(n) ____ is an ActivityGroup that supports the termination of tokens flowing in the portions of an …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#327** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a ControlNode that synchronizes multiple flows.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#328** A modeller needs an element that matches this description: “A(n) ____ is a control node that brings together multiple alternate flows. It is not used to synchro…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#329** A modeller needs an element that matches this description: “A(n) ____ is an ActivityEdge that is traversed by object tokens that may hold values. ____ also supp…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#330** A modeller needs an element that matches this description: “A(n) ____ is an abstract ActivityNode that may hold tokens within the object flow in an Activity. __…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#331** A modeller needs an element that matches this description: “A(n) ____ is a ValueSpecification that specifies the temporal distance between two time instants.” W…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#332** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a Constraint that refers to a DurationInterval.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#333** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ defines the range between two Durations.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#334** A modeller needs an element that matches this description: “A(n) ____ is a reference to a duration during an execution. It points out the NamedElement(s) in the…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#335** A modeller needs an element that matches this description: “A(n) ____ represents a node in a(n) ____ tree, which may be non-terminal or terminal. It defines a s…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#336** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ defines the range between two ValueSpecifications.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#337** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a Constraint that is specified by an Interval.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#338** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a specification of a Boolean value.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#339** A modeller needs an element that matches this description: “A(n) ____ is a specification of an Integer value.” Which UML metaclass is it?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#340** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ specifies the lack of a value.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#341** A modeller needs an element that matches this description: “A(n) ____ is a specification of a Real value.” Which UML metaclass is it?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#342** A modeller needs an element that matches this description: “A(n) ____ identifies a literal constant being modeled.” Which UML metaclass is it?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#343** A modeller needs an element that matches this description: “A(n) ____ is a specification of a String value.” Which UML metaclass is it?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#344** A modeller needs an element that matches this description: “A(n) ____ is a specification of an UnlimitedNatural number.” Which UML metaclass is it?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#346** A modeller needs an element that matches this description: “A(n) ____ is a ValueSpecification that specifies the computation of a collection of values either in…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#347** A modeller needs an element that matches this description: “A(n) ____ is a Constraint that refers to a TimeInterval.” Which UML metaclass is it?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#348** A modeller needs an element that matches this description: “A(n) ____ is a ValueSpecification that represents a time value.” Which UML metaclass is it?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#349** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ defines the range between two TimeExpressions.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#350** A modeller needs an element that matches this description: “A(n) ____ is a reference to a time instant during an execution. It points out the NamedElement in th…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#351** A modeller needs an element that matches this description: “A(n) ____ is the specification of a (possibly empty) set of values. A(n) ____ is a ParameterableElem…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#352** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ specifies a role played by a user or any other system that interacts with the subject.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#354** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ identifies a point in the behavior of a UseCase where that behavior can be extended by the behavior …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#355** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ relationship specifies that a UseCase contains the behavior defined in another UseCase.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#356** A modeller needs an element that matches this description: “A(n) ____ specifies a set of actions performed by its subjects, which yields an observable result th…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#357** Which UML 2.5.1 metaclass is defined as follows? “A model element that has both Association and Class properties. A(n) ____ can be seen as an Association that a…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#358** A modeller needs an element that matches this description: “A(n) ____ classifies a set of objects and specifies the features that characterize the structure and…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#359** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ describes a structure of collaborating elements (roles), each performing a specialized function, whi…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#360** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is used to specify the application of a pattern specified by a Collaboration to a specific situation…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#361** A modeller needs an element that matches this description: “A(n) ____ represents a modular part of a system that encapsulates its contents and whose manifestati…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#364** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ specifies links that enables communication between two or more instances. In contrast to Association…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#365** A modeller needs an element that matches this description: “A(n) ____ is an endpoint of a Connector, which attaches the Connector to a ConnectableElement.” Whic…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#366** A modeller needs an element that matches this description: “A(n) ____ may own Ports to specify typed interaction points.” Which UML metaclass is it?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#368** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ represents a usage (as part of a submachine State) of an entry/exit point Pseudostate defined in the…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#370** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is always defined in the context of a Classifier. It specifies which BehavioralFeatures of the Class…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#371** A modeller needs an element that matches this description: “A(n) ____ specifies a legal Transition for an Operation. Transitions of ProtocolStateMachines have t…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#372** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a top-level part of a StateMachine or a composite State, that serves as a container for the Verti…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#373** A modeller needs an element that matches this description: “A(n) ____ models a situation during which some (usually implicit) invariant condition holds.” Which …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#374** A modeller needs an element that matches this description: “A(n) ____ represents an arc between exactly one source Vertex and exactly one Target vertex (the sou…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#375** A modeller needs an element that matches this description: “A(n) ____ is an abstraction of a node in a StateMachine graph. It can be the source or destination o…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#376** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ may have InterfaceRealizations, and owns a set of Behaviors one of which may specify the behavior of…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#377** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a type whose instances are identified only by their value.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#378** A modeller needs an element that matches this description: “A(n) ____ is a DataType whose values are enumerated in the model as EnumerationLiterals.” Which UML …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#379** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a user-defined data value for an Enumeration.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#381** A modeller needs an element that matches this description: “A(n) ____ is a specialized realization relationship between a BehavioredClassifier and an Interface.…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#382** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ defines a predefined DataType, without any substructure. A(n) ____ may have an algebra and operation…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#383** A modeller needs an element that matches this description: “A(n) ____ is a declaration stating that a Classifier is prepared to react to the receipt of a Signal…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#384** A modeller needs an element that matches this description: “A(n) ____ is a specification of a kind of communication between objects in which a reaction is async…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#385** A modeller needs an element that matches this description: “A(n) ____ defines how the contents of one package are extended by the contents of another package.” …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#386** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a kind of ExecutionSpecification representing the execution of an Action.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#387** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a kind of ExecutionSpecification representing the execution of a Behavior.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#388** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a kind of CombinedFragment that is used for the consider and ignore cases, which require lists of…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#390** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ represents moments in time at which Actions or Behaviors start or finish.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#391** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a specification of the execution of a unit of Behavior or Action within the Lifeline. The duratio…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#392** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a MessageEnd which serves as a connection point for relating a Message which has a MessageEnd (se…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#393** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ represents a binary relation between two OccurrenceSpecifications, to describe that one OccurrenceSp…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#394** A modeller needs an element that matches this description: “A(n) ____ is a unit of Behavior that focuses on the observable exchange of information between conne…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#395** A modeller needs an element that matches this description: “A(n) ____ is a Boolean expression that guards an operand in a CombinedFragment.” Which UML metaclass…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#396** A modeller needs an element that matches this description: “A(n) ____ is contained in a CombinedFragment. A(n) ____ represents one operand of the expression giv…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#397** A modeller needs an element that matches this description: “A(n) ____ represents an individual participant in the Interaction. While parts and structural featur…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#398** A modeller needs an element that matches this description: “A(n) ____ defines a particular communication between Lifelines of an Interaction.” Which UML metacla…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#400** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ specifies the occurrence of Message events, such as sending and receiving of Signals or invoking or …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#401** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is the basic semantic unit of Interactions. The sequences of occurrences specified by them are the m…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#402** A modeller needs an element that matches this description: “A(n) ____ is a description of the internal Interactions of one Lifeline relative to an Interaction.”…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#403** A modeller needs an element that matches this description: “A(n) ____ is a runtime constraint on the participants of the Interaction. It may be used to specify …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#404** A modeller needs an element that matches this description: “A(n) ____ is an association between two deployment targets, through which they are able to exchange …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#405** A modeller needs an element that matches this description: “A(n) ____ is an artifact or artifact instance that has been deployed to a deployment target.” Which …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#406** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is the location for a deployed artifact.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#407** A modeller needs an element that matches this description: “A(n) ____ is a node that offers a(n) ____ for specific types of components that are deployed on it i…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#408** A modeller needs an element that matches this description: “A(n) ____ is the concrete physical rendering of one or more model elements by an artifact.” Which UM…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#409** A modeller needs an element that matches this description: “A(n) ____ is computational resource upon which artifacts may be deployed for execution. ____ can be …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#410** A modeller needs an element that matches this description: “A(n) ____ is a Relationship that relates two Elements or sets of Elements that represent the same co…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#411** A modeller needs an element that matches this description: “A(n) ____ is a textual annotation that can be attached to a set of Elements.” Which UML metaclass is…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#412** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a condition or restriction expressed in natural language text or in a machine readable language f…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#413** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a Relationship that signifies that a single model Element or a set of model Elements requires oth…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#414** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ represents a relationship between a collection of source model Elements and a collection of target m…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#415** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a constituent of a model. As such, it has the capability of owning other ____.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#416** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ identifies a NamedElement in a Namespace other than the one that owns that NamedElement and allows t…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#417** A modeller needs an element that matches this description: “A multiplicity is a definition of an inclusive interval of non-negative integers beginning with a lo…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#418** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an Element in a model that may have a name. The name may be given directly and/or via the use of …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#419** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an Element in a model that owns and/or imports a set of NamedElements that can be identified by n…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#420** A modeller needs an element that matches this description: “A(n) ____ is a NamedElement that may be owned directly by a Package. A(n) ____ is also able to serve…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#421** A modeller needs an element that matches this description: “A(n) ____ is a Relationship that imports all the non-private members of a Package into the Namespace…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#424** A modeller needs an element that matches this description: “A(n) ____ constrains the values represented by a TypedElement.” Which UML metaclass is it?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#425** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a NamedElement that may have a Type specified for it.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#426** A modeller needs an element that matches this description: “A(n) ____ is a Dependency in which the client Element requires the supplier Element (or set of Eleme…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#427** Which UML 2.5.1 metaclass is defined as follows? “A trigger for a(n) ____ is triggered by the receipt of any message that is not explicitly handled by any relat…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#428** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ models the receipt by an object of a message invoking a call of an Operation.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#429** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ models a change in the system configuration that makes a condition true.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#430** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is the specification of some occurrence that may potentially trigger effects by an object.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#431** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ specifies the receipt by an object of either an Operation call or a Signal instance.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#432** A modeller needs an element that matches this description: “A(n) ____ is a Behavior whose specification is given in a textual language other than UML.” Which UM…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#433** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ represents the receipt of an asynchronous Signal instance.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#434** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an Event that occurs at a specific point in time.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#435** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a relationship between two classifiers signifying that the substituting classifier complies with …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#436** A modeller needs an element that matches this description: “A(n) ____ represents a classification of instances according to their Features.” Which UML metaclass…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#437** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ declares a behavioral or structural characteristic of Classifiers.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#438** A modeller needs an element that matches this description: “A(n) ____ is a taxonomic relationship between a more general Classifier and a more specific Classifi…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#439** A modeller needs an element that matches this description: “A(n) ____ is a PackageableElement whose instances represent sets of Generalization relationships.” W…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#440** A modeller needs an element that matches this description: “A(n) ____ is a model element that represents an instance in a modeled system. A(n) ____ can act as a…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#441** A modeller needs an element that matches this description: “A(n) ____ is a ValueSpecification that identifies an instance.” Which UML metaclass is it?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#442** A modeller needs an element that matches this description: “A(n) ____ is a specification of an argument used to pass information into or out of an invocation of…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#443** A modeller needs an element that matches this description: “A(n) ____ designates alternative sets of inputs or outputs that a Behavior may use.” Which UML metac…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#444** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an element that, when defined in the context of a Classifier, can be redefined more specifically …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#445** A modeller needs an element that matches this description: “A(n) ____ designates that an entity modeled by an InstanceSpecification has a value or values for a …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#446** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a typed feature of a Classifier that specifies the structure of instances of the Classifier.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#451** A modeller needs an element that matches this description: “A(n) ____ is an AcceptEventAction that handles the receipt of a synchronous call request. In additio…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#452** A modeller needs an element that matches this description: “A(n) ____ is an Action that waits for the occurrence of one or more specific Events.” Which UML meta…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#453** A modeller needs an element that matches this description: “A(n) ____ is a kind of InputPin that executes an Action to determine the values to input to another …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#454** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a WriteStructuralFeatureAction for adding values to a StructuralFeature.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#455** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a WriteVariableAction for adding values to a Variable.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#456** A modeller needs an element that matches this description: “A(n) ____ is an InvocationAction that transmits a Signal instance to all the potential target object…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#458** A modeller needs an element that matches this description: “A(n) ____ is an Element that represents a single branch of a ConditionalNode, including a test and a…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#459** A modeller needs an element that matches this description: “A(n) ____ is an Action that destroys all links of an Association in which a particular object partic…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#460** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a StructuralFeatureAction that removes all values of a StructuralFeature.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#461** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a VariableAction that removes all values of a Variable.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#462** A modeller needs an element that matches this description: “A(n) ____ is a StructuredActivityNode that chooses one among some number of alternative collections …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#463** A modeller needs an element that matches this description: “A(n) ____ is a WriteLinkAction for creating links.” Which UML metaclass is it?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#464** A modeller needs an element that matches this description: “A(n) ____ is a CreateLinkAction for creating link objects (AssociationClasse instances).” Which UML …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#465** A modeller needs an element that matches this description: “A(n) ____ is an Action that creates an instance of the specified Classifier.” Which UML metaclass is…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#466** A modeller needs an element that matches this description: “A(n) ____ is a WriteLinkAction that destroys links (including link objects).” Which UML metaclass is…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#467** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an Action that destroys objects.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#468** A modeller needs an element that matches this description: “A(n) ____ is an ObjectNode used to indicate a collection input or output for an ExpansionRegion. A c…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#469** A modeller needs an element that matches this description: “A(n) ____ is a StructuredActivityNode that executes its content multiple times corresponding to elem…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#470** A modeller needs an element that matches this description: “A(n) ____ is a Pin that holds input values to be consumed by an Action.” Which UML metaclass is it?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#474** Which UML 2.5.1 metaclass is defined as follows? “____ is an Element that identifies on end of a link to be read or written by a LinkAction. As a link (that is …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#476** A modeller needs an element that matches this description: “A(n) ____ is a StructuredActivityNode that represents an iterative loop with setup, test, and body s…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#477** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an Action whose functionality is not specified within UML.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#478** A modeller needs an element that matches this description: “A(n) ____ is a Pin that holds output values produced by an Action.” Which UML metaclass is it?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#479** A modeller needs an element that matches this description: “A(n) ____ is an ObjectNode and MultiplicityElement that provides input values to an Action or accept…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#480** A modeller needs an element that matches this description: “A(n) ____ is an Element that is used as part of LinkEndData to provide the value for a single qualif…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#481** A modeller needs an element that matches this description: “A(n) ____ is an Action that retrieves the current instances of a Classifier.” Which UML metaclass is…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#482** A modeller needs an element that matches this description: “A(n) ____ is an Action that determines whether an object is classified by a given Classifier.” Which…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#483** A modeller needs an element that matches this description: “A(n) ____ is a LinkAction that navigates across an Association to retrieve the objects on one end.” …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#484** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an Action that retrieves an end object from a link object.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#485** A modeller needs an element that matches this description: “A(n) ____ is an Action that retrieves a qualifier end value from a link object.” Which UML metaclass…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#486** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an Action that retrieves the context object of the Behavior execution within which the ____ execu…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#487** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a StructuralFeatureAction that retrieves the values of a StructuralFeature.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#488** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a VariableAction that retrieves the values of a Variable.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#489** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an Action that changes the Classifiers that classify an object.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#490** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an Action that reduces a collection to a single value by repeatedly combining the elements of the…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#491** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is a WriteStructuralFeatureAction that removes values from a StructuralFeature.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#492** A modeller needs an element that matches this description: “A(n) ____ is a WriteVariableAction that removes values from a Variables.” Which UML metaclass is it?…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#493** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an Action that accepts a set of reply values and a value containing return information produced b…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#494** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an InvocationAction that transmits an input object to the target object, which is handled as a re…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#495** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an InvocationAction that creates a Signal instance and transmits it to the target object. Values …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#496** A modeller needs an element that matches this description: “A(n) ____ is a StructuredActivityNode that executes a sequence of ExecutableNodes in order.” Which U…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#497** A modeller needs an element that matches this description: “A(n) ____ is an Action that starts the classifierBehavior of the input object.” Which UML metaclass …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#498** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an InvocationAction that starts the execution either of a directly instantiated Behavior or of th…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#500** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an Action that tests if two values are identical objects.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#501** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an Action that retrieves the values of the StructuralFeatures of an object and places them on Out…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#502** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an InputPin that provides a value by evaluating a ValueSpecification.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#503** Which statement best describes the UML metaclass Activity?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#504** Which statement best describes the UML metaclass ActivityEdge?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#505** Which statement best describes the UML metaclass ActivityFinalNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#506** Which statement best describes the UML metaclass ActivityGroup?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#507** Which statement best describes the UML metaclass ActivityNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#508** Which statement best describes the UML metaclass ActivityParameterNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#509** Which statement best describes the UML metaclass ActivityPartition?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#510** Which statement best describes the UML metaclass CentralBufferNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#511** Which statement best describes the UML metaclass ControlFlow?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#512** Which statement best describes the UML metaclass ControlNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#513** Which statement best describes the UML metaclass DataStoreNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#514** Which statement best describes the UML metaclass DecisionNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#515** Which statement best describes the UML metaclass ExecutableNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#516** Which statement best describes the UML metaclass FinalNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#517** Which statement best describes the UML metaclass FlowFinalNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#518** Which statement best describes the UML metaclass ForkNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#519** Which statement best describes the UML metaclass InitialNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#520** Which statement best describes the UML metaclass InterruptibleActivityRegion?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#521** Which statement best describes the UML metaclass JoinNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#522** Which statement best describes the UML metaclass MergeNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#523** Which statement best describes the UML metaclass ObjectFlow?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#524** Which statement best describes the UML metaclass ObjectNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#525** Which statement best describes the UML metaclass Variable?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#526** Which statement best describes the UML metaclass Duration?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#527** Which statement best describes the UML metaclass DurationConstraint?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#528** Which statement best describes the UML metaclass DurationInterval?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#529** Which statement best describes the UML metaclass DurationObservation?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#530** Which statement best describes the UML metaclass Expression?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#531** Which statement best describes the UML metaclass Interval?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#532** Which statement best describes the UML metaclass IntervalConstraint?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#533** Which statement best describes the UML metaclass LiteralBoolean?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#534** Which statement best describes the UML metaclass LiteralInteger?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#535** Which statement best describes the UML metaclass LiteralNull?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#536** Which statement best describes the UML metaclass LiteralReal?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#537** Which statement best describes the UML metaclass LiteralSpecification?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#538** Which statement best describes the UML metaclass LiteralString?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#539** Which statement best describes the UML metaclass LiteralUnlimitedNatural?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#540** Which statement best describes the UML metaclass Observation?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#541** Which statement best describes the UML metaclass OpaqueExpression?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#542** Which statement best describes the UML metaclass TimeConstraint?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#543** Which statement best describes the UML metaclass TimeExpression?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#544** Which statement best describes the UML metaclass TimeInterval?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#545** Which statement best describes the UML metaclass TimeObservation?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#546** Which statement best describes the UML metaclass ValueSpecification?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#547** Which statement best describes the UML metaclass Actor?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#548** Which statement best describes the UML metaclass Extend?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”. removed: giveaway: Every distractor had a blank and the right answer had none.
- **#549** Which statement best describes the UML metaclass ExtensionPoint?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#550** Which statement best describes the UML metaclass Include?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#551** Which statement best describes the UML metaclass UseCase?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#552** Which statement best describes the UML metaclass Association?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#553** Which statement best describes the UML metaclass AssociationClass?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#554** Which statement best describes the UML metaclass Class?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#555** Which statement best describes the UML metaclass Collaboration?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#556** Which statement best describes the UML metaclass CollaborationUse?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#557** Which statement best describes the UML metaclass Component?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#558** Which statement best describes the UML metaclass ComponentRealization?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”. removed: giveaway: Every distractor had a blank and the right answer had none.
- **#559** Which statement best describes the UML metaclass ConnectableElement?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#560** Which statement best describes the UML metaclass Connector?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#561** Which statement best describes the UML metaclass ConnectorEnd?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#562** Which statement best describes the UML metaclass EncapsulatedClassifier?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#563** Which statement best describes the UML metaclass Port?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#564** Which statement best describes the UML metaclass StructuredClassifier?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#565** Which statement best describes the UML metaclass ConnectionPointReference?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#566** Which statement best describes the UML metaclass FinalState?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”. removed: giveaway: Every distractor had a blank and the right answer had none.
- **#567** Which statement best describes the UML metaclass ProtocolStateMachine?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#568** Which statement best describes the UML metaclass ProtocolTransition?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#569** Which statement best describes the UML metaclass Pseudostate?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#570** Which statement best describes the UML metaclass Region?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#571** Which statement best describes the UML metaclass State?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#572** Which statement best describes the UML metaclass StateMachine?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#573** Which statement best describes the UML metaclass Transition?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#574** Which statement best describes the UML metaclass Vertex?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#575** Which statement best describes the UML metaclass BehavioredClassifier?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#576** Which statement best describes the UML metaclass DataType?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#577** Which statement best describes the UML metaclass Enumeration?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#578** Which statement best describes the UML metaclass EnumerationLiteral?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#579** Which statement best describes the UML metaclass Interface?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#580** Which statement best describes the UML metaclass InterfaceRealization?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#581** Which statement best describes the UML metaclass PrimitiveType?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#582** Which statement best describes the UML metaclass Reception?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#583** Which statement best describes the UML metaclass Signal?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#584** Which statement best describes the UML metaclass Model?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#585** Which statement best describes the UML metaclass Package?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#586** Which statement best describes the UML metaclass PackageMerge?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#587** Which statement best describes the UML metaclass ActionExecutionSpecification?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#588** Which statement best describes the UML metaclass BehaviorExecutionSpecification?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#589** Which statement best describes the UML metaclass CombinedFragment?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#590** Which statement best describes the UML metaclass ConsiderIgnoreFragment?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#591** Which statement best describes the UML metaclass Continuation?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#592** Which statement best describes the UML metaclass DestructionOccurrenceSpecification?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”. removed: giveaway: Every distractor had a blank and the right answer had none.
- **#593** Which statement best describes the UML metaclass ExecutionOccurrenceSpecification?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#594** Which statement best describes the UML metaclass ExecutionSpecification?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#595** Which statement best describes the UML metaclass Gate?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#596** Which statement best describes the UML metaclass GeneralOrdering?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#597** Which statement best describes the UML metaclass Interaction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#598** Which statement best describes the UML metaclass InteractionConstraint?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#599** Which statement best describes the UML metaclass InteractionFragment?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#600** Which statement best describes the UML metaclass InteractionOperand?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#601** Which statement best describes the UML metaclass InteractionUse?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#602** Which statement best describes the UML metaclass Lifeline?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#603** Which statement best describes the UML metaclass Message?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#604** Which statement best describes the UML metaclass MessageEnd?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#605** Which statement best describes the UML metaclass MessageOccurrenceSpecification?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#606** Which statement best describes the UML metaclass OccurrenceSpecification?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#607** Which statement best describes the UML metaclass PartDecomposition?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#608** Which statement best describes the UML metaclass StateInvariant?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#609** Which statement best describes the UML metaclass Artifact?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#610** Which statement best describes the UML metaclass CommunicationPath?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#611** Which statement best describes the UML metaclass DeployedArtifact?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#612** Which statement best describes the UML metaclass Deployment?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#613** Which statement best describes the UML metaclass DeploymentSpecification?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#614** Which statement best describes the UML metaclass DeploymentTarget?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#615** Which statement best describes the UML metaclass Device?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#616** Which statement best describes the UML metaclass ExecutionEnvironment?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#617** Which statement best describes the UML metaclass Manifestation?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#618** Which statement best describes the UML metaclass Node?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#619** Which statement best describes the UML metaclass Abstraction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#620** Which statement best describes the UML metaclass Comment?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#621** Which statement best describes the UML metaclass Constraint?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#622** Which statement best describes the UML metaclass Dependency?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#623** Which statement best describes the UML metaclass DirectedRelationship?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#624** Which statement best describes the UML metaclass Element?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#625** Which statement best describes the UML metaclass ElementImport?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#626** Which statement best describes the UML metaclass MultiplicityElement?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#627** Which statement best describes the UML metaclass NamedElement?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#628** Which statement best describes the UML metaclass Namespace?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#629** Which statement best describes the UML metaclass PackageableElement?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#630** Which statement best describes the UML metaclass PackageImport?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#631** Which statement best describes the UML metaclass Realization?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#632** Which statement best describes the UML metaclass Relationship?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#633** Which statement best describes the UML metaclass Type?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#634** Which statement best describes the UML metaclass TypedElement?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#635** Which statement best describes the UML metaclass Usage?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#636** Which statement best describes the UML metaclass AnyReceiveEvent?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#637** Which statement best describes the UML metaclass Behavior?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#638** Which statement best describes the UML metaclass CallEvent?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#639** Which statement best describes the UML metaclass ChangeEvent?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#640** Which statement best describes the UML metaclass Event?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#641** Which statement best describes the UML metaclass MessageEvent?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#642** Which statement best describes the UML metaclass OpaqueBehavior?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#643** Which statement best describes the UML metaclass SignalEvent?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#644** Which statement best describes the UML metaclass TimeEvent?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#645** Which statement best describes the UML metaclass Trigger?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#646** Which statement best describes the UML metaclass Substitution?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#647** Which statement best describes the UML metaclass BehavioralFeature?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#648** Which statement best describes the UML metaclass Classifier?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#649** Which statement best describes the UML metaclass Feature?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#650** Which statement best describes the UML metaclass Generalization?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#651** Which statement best describes the UML metaclass GeneralizationSet?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#652** Which statement best describes the UML metaclass InstanceSpecification?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#653** Which statement best describes the UML metaclass InstanceValue?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#654** Which statement best describes the UML metaclass Operation?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#655** Which statement best describes the UML metaclass Parameter?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#656** Which statement best describes the UML metaclass ParameterSet?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#657** Which statement best describes the UML metaclass Property?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#658** Which statement best describes the UML metaclass RedefinableElement?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#659** Which statement best describes the UML metaclass Slot?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#660** Which statement best describes the UML metaclass StructuralFeature?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#661** Which statement best describes the UML metaclass VariableAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#662** Which statement best describes the UML metaclass WriteLinkAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#663** Which statement best describes the UML metaclass WriteStructuralFeatureAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#664** Which statement best describes the UML metaclass WriteVariableAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#665** Which statement best describes the UML metaclass AcceptCallAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#666** Which statement best describes the UML metaclass AcceptEventAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#667** Which statement best describes the UML metaclass Action?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#668** Which statement best describes the UML metaclass ActionInputPin?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#669** Which statement best describes the UML metaclass AddStructuralFeatureValueAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#670** Which statement best describes the UML metaclass AddVariableValueAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#671** Which statement best describes the UML metaclass BroadcastSignalAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#672** Which statement best describes the UML metaclass CallAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#673** Which statement best describes the UML metaclass CallBehaviorAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#674** Which statement best describes the UML metaclass CallOperationAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#675** Which statement best describes the UML metaclass Clause?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#676** Which statement best describes the UML metaclass ClearAssociationAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#677** Which statement best describes the UML metaclass ClearStructuralFeatureAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#678** Which statement best describes the UML metaclass ClearVariableAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#679** Which statement best describes the UML metaclass ConditionalNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#680** Which statement best describes the UML metaclass CreateLinkAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#681** Which statement best describes the UML metaclass CreateLinkObjectAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#682** Which statement best describes the UML metaclass CreateObjectAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#683** Which statement best describes the UML metaclass DestroyLinkAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#684** Which statement best describes the UML metaclass DestroyObjectAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#685** Which statement best describes the UML metaclass ExpansionNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#686** Which statement best describes the UML metaclass ExpansionRegion?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#687** Which statement best describes the UML metaclass InputPin?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#688** Which statement best describes the UML metaclass InvocationAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#689** Which statement best describes the UML metaclass LinkAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#690** Which statement best describes the UML metaclass LinkEndCreationData?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#691** Which statement best describes the UML metaclass LinkEndData?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#692** Which statement best describes the UML metaclass LinkEndDestructionData?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#693** Which statement best describes the UML metaclass LoopNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#694** Which statement best describes the UML metaclass OpaqueAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#695** Which statement best describes the UML metaclass OutputPin?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#696** Which statement best describes the UML metaclass Pin?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#697** Which statement best describes the UML metaclass QualifierValue?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#698** Which statement best describes the UML metaclass ReadExtentAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#699** Which statement best describes the UML metaclass ReadIsClassifiedObjectAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#700** Which statement best describes the UML metaclass ReadLinkAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#701** Which statement best describes the UML metaclass ReadLinkObjectEndAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#702** Which statement best describes the UML metaclass ReadLinkObjectEndQualifierAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#703** Which statement best describes the UML metaclass ReadSelfAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#704** Which statement best describes the UML metaclass ReadStructuralFeatureAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#705** Which statement best describes the UML metaclass ReadVariableAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#706** Which statement best describes the UML metaclass ReclassifyObjectAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#707** Which statement best describes the UML metaclass ReduceAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#708** Which statement best describes the UML metaclass RemoveStructuralFeatureValueAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#709** Which statement best describes the UML metaclass RemoveVariableValueAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#710** Which statement best describes the UML metaclass ReplyAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#711** Which statement best describes the UML metaclass SendObjectAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#712** Which statement best describes the UML metaclass SendSignalAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#713** Which statement best describes the UML metaclass SequenceNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#714** Which statement best describes the UML metaclass StartClassifierBehaviorAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#715** Which statement best describes the UML metaclass StartObjectBehaviorAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#716** Which statement best describes the UML metaclass StructuralFeatureAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#717** Which statement best describes the UML metaclass StructuredActivityNode?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#718** Which statement best describes the UML metaclass TestIdentityAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#719** Which statement best describes the UML metaclass UnmarshallAction?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#720** Which statement best describes the UML metaclass ValuePin?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1011** Which property of UseCase is described as: “The ____ relationships owned by this UseCase.”?  
  corrected: Another option fitted the same blanked wording equally well (e.g. extend / include); swapped that distractor out.
- **#1029** Which property of State is described as: “The entry and exit ____ points used in conjunction with this (submachine) State, i.e., as targets and sources, respect…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1045** Which property of StateMachine is described as: “References the submachine(s) in case of a(n) ____. Multiple machines are referenced in case of a concurrent Sta…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1048** Which property of Transition is described as: “A(n) ____ is a Constraint that provides a fine-grained control over the firing of the Transition. The ____ is eva…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1067** Which property of Package is described as: “Provides an identifier for the package that can be used for many purposes. A(n) ____ is the universally unique ident…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1077** Which property of ExecutionOccurrenceSpecification is described as: “References the ____ specification describing the ____ that is started or finished at this E…  
  corrected: Restored the metaclass name that had been blanked along with the answer.
- **#1078** Which property of ExecutionSpecification is described as: “References the OccurrenceSpecification that designates the ____ of the Action or Behavior.”?  
  corrected: Another option fitted the same blanked wording equally well (e.g. finish / start); swapped that distractor out.
- **#1109** Which property of MultiplicityElement is described as: “The ____ bound of the multiplicity interval.”?  
  corrected: Another option fitted the same blanked wording equally well (e.g. lower / upper); swapped that distractor out.
- **#1139** Which property of InstanceSpecification is described as: “A(n) ____ giving the value or values of a StructuralFeature of the instance. An InstanceSpecification …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1140** Which property of InstanceSpecification is described as: “A(n) ____ of how to compute, derive, or construct the instance.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1144** Which property of Operation is described as: “The ____ that owns this Operation, if any.”?  
  corrected: Another option fitted the same blanked wording equally well (e.g. datatype / interface); swapped that distractor out.
- **#1168** Which property of Property is described as: “The ____ that owns this Property, if any.”?  
  corrected: Another option fitted the same blanked wording equally well (e.g. class / datatype / interface); swapped that distractor out.
- **#1170** Which property of Property is described as: “A ValueSpecification that is evaluated to give a(n) ____ for the Property when an instance of the owning Classifier…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1217** Which InteractionOperatorKind literal means: “The InteractionOperatorKind ____ designates that the CombinedFragment represents a(n) ____ sequencing between the …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1218** Which InteractionOperatorKind literal means: “The InteractionOperatorKind ____ designates that the CombinedFragment represents a(n) ____. The ____ operand will …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1219** Which InteractionOperatorKind literal means: “The InteractionOperatorKind ____ designates that the CombinedFragment represents a(n) ____ region. A(n) ____ regio…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1235** Which MessageSort literal means: “The message is a(n) ____ message to an operation call.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1262** Which ExpansionKind literal means: “A(n) ____ of input collection elements flows into a single execution of the content of the ExpansionRegion, in the order of …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1264** Which UML metaclass owns this constraint? “Each clause of a ____ must have the same number of bodyOutput pins as the ____ has result OutputPins, and each clause…  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1265** Which UML metaclass owns this constraint? “The union of the ExecutableNodes in the test and body parts of all clauses must be the same as the subset of nodes co…  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1266** Which UML metaclass owns this constraint? “If a non-literal ValueSpecification is used for lowerValue or upperValue, then that specification must be a constant …  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1267** Which UML metaclass owns this constraint? “If a non-literal ValueSpecification is used for lowerValue or upperValue, then evaluating that specification must not…  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1268** Which UML metaclass owns this constraint? “No two clauses within a ____ may be predecessorClauses of each other, either directly or indirectly.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1269** Which UML metaclass owns this constraint? “No ExecutableNode in the ConditionNode may appear in the test or body part of more than one clause of a ____.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1358** Which UML metaclass owns this constraint? “The association ends of a ____ are typed by DeploymentTargets.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1361** A modeller needs an element that matches this description: “A(n) ____ exposes a ConnectableElement as a formal parameter for a template.” Which UML metaclass is…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1372** Which class of the fUML execution model is described as: “A(n) ____ represents the occurrence of a signal event due to the receipt of a specific signal instance…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1373** A modeller needs an element that matches this description: “A(n) ____ is an Element that can optionally be defined as a template and bound to other templates.” …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1376** Which class of the fUML execution model is described as: “A(n) ____ handles signal reception events. This is an abstract class intended to provide a common inte…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1378** Which statement best describes the UML metaclass TemplateParameterSubstitution?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1379** Which class of the fUML execution model is described as: “A(n) ____ is an action activation for a start classifier behavior action.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1384** Which class of the fUML execution model is described as: “A(n) ____ is a compund value whose (single) type is a data type other than a primitive type or an enum…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1385** Which UML metaclass owns this constraint? “The parameter of an ____ must be from the containing Activity.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1388** Which UML metaclass owns this constraint? “Ends of ____ with more than two ends must be owned by the ____ itself.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1395** Which UML metaclass owns this constraint? “Each parameterSubstitution must refer to a formal TemplateParameter of the target TemplateSignature.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1399** Which UML metaclass owns this constraint? “The parameteredElement has no direct features, and if constrainedElement is empty it has no generalizations.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1405** fUML adds this constraint to which UML metaclass? “If a(n) ____ is abstract, it must have no method. Otherwise it must not have more than one method and it must…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1410** Which class of the fUML execution model is described as: “A(n) ____ is a value whose (single) type is a primitive type.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1412** Which UML metaclass owns this constraint? “A ____ can have at most one initial Vertex.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1416** Which UML metaclass owns this constraint? “If this ____ is outside an 'alt' CombinedFragment, for every InteractionOperator inside that CombinedFragment there m…  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1419** Which UML metaclass owns this constraint? “In a complete statemachine, a choice Vertex must have at least one incoming and one outgoing Transition.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1421** Which UML metaclass owns this constraint? “The ____ that maps to a GeneralizationSet may neither be a specific nor a general ____ in any of the Generalization r…  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1423** Which UML metaclass owns this constraint? “The multiplicity of the object InputPin is 1..1.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1428** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is used to indicate that the properties of a metaclass are extended through a stereotype, and gives …  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1438** Which UML metaclass owns this constraint? “The multiplicity of the open Association end must be compatible with the multiplicity of the result OutputPin.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1439** Which UML metaclass owns this constraint? “Only in and inout ____ may have a delete effect. Only out, inout, and return ____ may have a create effect.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1451** Which UML metaclass owns this constraint? “In the case when the ____ signature is a Signal, the arguments of the ____ must correspond to the attributes of the S…  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1453** Which UML metaclass owns this constraint? “____ may not have ObjectNodes at either end, except for ObjectNodes with control type.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1474** fUML adds this constraint to which UML metaclass? “A(n) ____ must not be abstract.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1475** Which statement best describes the UML metaclass ProfileApplication?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1479** Which property of Clause is described as: “The set of ExecutableNodes that are executed in order to provide a(n) ____ result for the Clause.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1480** Which class of the fUML execution model is described as: “A(n) ____ is a central buffer node activation for a node that is a data store node.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1489** Which UML metaclass owns this constraint? “Reentrant behaviors cannot have stream ____.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1495** Which class of the fUML execution model is described as: “A(n) ____ is a structured activity node activation for a node that is a loop node.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1500** Which UML metaclass owns this constraint? “The edges of a ____ are all the ActivityEdges with source and target ActivityNodes contained directly or indirectly w…  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1503** Which UML metaclass owns this constraint? “A ____ is not allowed to have both a submachine and Regions.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1509** Which UML metaclass owns this constraint? “The interruptingEdges of an ____ must have their source in the region and their target outside the region, but within…  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1515** Which class of the fUML execution model is described as: “A(n) ____ is a structured value with by-value semantics. Values are associated with each structural fe…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1517** Which UML metaclass owns this constraint? “The actual ParameterableElement must be compatible with the formal TemplateParameter, e.g., the actual ParameterableE…  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1518** Which UML metaclass owns this constraint? “The qualifiers must be qualifiers of the Association end.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1529** Which UML metaclass owns this constraint? “The decider Pin must be on an Action in the test section of the ____ and must be of type Boolean with multiplicity 1.…  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1532** Which class of the fUML execution model is described as: “A(n) ____ is an action activation for a value specification action.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1539** Which UML metaclass owns this constraint? “If an ____ represents a Property and has a superPartition, then the Property must be of a Classifier represented by t…  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1542** Which UML metaclass owns this constraint? “A ____ may only generalize or specialize another ____.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1556** Which class of the fUML execution model is described as: “A(n) ____ is a special kind of behavior used to represent the type of a call event execution. It is no…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1558** Which statement best describes the UML metaclass ExtensionEnd?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1559** Which UML metaclass owns this constraint? “The Association cannot be an abstract Classifier.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1565** Which class of the fUML execution model is described as: “A(n) ____ is a specialized accept event action activation for an accept call action.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1578** Which UML 2.5.1 metaclass is defined as follows? “A(n) ____ is an Element that can be exposed as a formal TemplateParameter for a template, or specified as an a…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1580** Which UML metaclass owns this constraint? “An ____ with a constant weight may not target an ObjectNode, with optionally intervening ControlNodes, that has an up…  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1588** Which UML metaclass owns this constraint? “The end Property must be an Association memberEnd.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1597** Which UML metaclass owns this constraint? “isActual() implies that no other actualGate of the parent InteractionUse returns the same getName() as returned for s…  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1602** fUML adds this constraint to which UML metaclass? “A(n) ____ must not have an associated method.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1603** Which property of Behavior is described as: “The BehavioredClassifier that is the ____ for the execution of the Behavior. A Behavior that is directly owned as a…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1613** Which statement best describes the UML metaclass ExceptionHandler?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1619** Which UML metaclass owns this constraint? “The type of the result OutputPin must be the same as the Association of the ____.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1622** Which UML metaclass owns this constraint? “____ names should not clash with keyword names for the extended model element.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1623** Which statement best describes the UML metaclass RedefinableTemplateSignature?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1624** Which class of the fUML execution model is described as: “A(n) ____ is an action activation for a structural feature action.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1625** Which UML metaclass owns this constraint? “The test and body parts of a ConditionalNode must be disjoint with each other.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1630** A modeller needs an element that matches this description: “A(n) ____ is an OpaqueBehavior that does not access or modify any objects or other external data.” W…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1638** In the fUML execution model, CallEventExecution is a direct specialisation of which class?  
  removed: giveaway: Only one option ends in “Execution”, the subject’s own suffix.
- **#1640** Which class of the fUML execution model is described as: “A(n) ____ is an activity node activation group used for activating nodes inside an expansion region. I…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1645** Which UML metaclass owns this constraint? “A ____ may not specify onPort.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1647** Which UML metaclass owns this constraint? “If there is no name, or one of the containing Namespaces has no name, there is no qualifiedName.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1651** Which UML metaclass owns this constraint? “The owned attributes and owned ends of an ____ are disjoint.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1657** Which UML metaclass owns this constraint? “The number and order of argument InputPins must be the same as the number and order of attributes of the signal.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1676** Which UML metaclass owns this constraint? “A subsetting ____ may strengthen the type of the subsetted ____, and its upper bound may be less.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1679** Which UML metaclass owns this constraint? “If it is not empty, then upperValue must have an UnlimitedNatural value.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1681** Which UML metaclass owns this constraint? “The multiplicity of the result OutputPin is 1..1.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1682** Which UML metaclass owns this constraint? “The states of a ____ cannot have entry, exit, or do activity Behaviors.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1685** Which class of the fUML execution model is described as: “A(n) ____ is a write link action activation for a destroy link action.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1686** Which UML metaclass owns this constraint? “isInsideCF() implies that no other inside cfragmentGate attached to a message with its other end in the same Interact…  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1687** Which class of the fUML execution model is described as: “A(n) ____ is an activity node activation for a node that is a control node.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1694** Which class of the fUML execution model is described as: “A(n) ____ is an action activation for a clear association action.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1697** Which UML metaclass owns this constraint? “A ____ with kind external can source any Vertex except entry points.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1698** Which UML metaclass owns this constraint? “A ____ has one constrainedElement.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1700** Which UML metaclass owns this constraint? “The types of the ownedParameters are all DataTypes, which may not nest anything but other DataTypes.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1708** Which class of the fUML execution model is described as: “A(n) ____ is an action activation for a reduce action.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1712** Which statement best describes the UML metaclass TemplateSignature?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1717** Which UML metaclass owns this constraint? “A binding of a PropertyTemplateParameter representing an attribute must be to an attribute.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1718** Which UML metaclass owns this constraint? “The entry Pseudostates must be Pseudostates with kind entryPoint.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1726** Which UML metaclass owns this constraint? “A ____ cannot be applied to itself.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1730** Which class of the fUML execution model is described as: “A(n) ____ is a primitive value whose type is UnlimitedNatural.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1731** Which class of the fUML execution model is described as: “A(n) ____ is an evaluation whose specification is an instance value.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1734** Which class of the fUML execution model is described as: “A(n) ____ is a value whose (single) type is an enumeration. It's literal must be an owned literal of i…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1737** Which UML metaclass owns this constraint? “An ____ may have a selection Behavior only if it has an ObjectNode as its source.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1743** Which UML metaclass owns this constraint? “If onPort has no value, the operation must be an owned or inherited feature of the type of the target InputPin, other…  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1751** Which class of the fUML execution model is described as: “A(n) ____ is a primitive value whose type is Boolean.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1754** Which UML metaclass owns this constraint? “____ can only be involved in binary Associations.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1755** Which statement best describes the UML metaclass Extension?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1761** Which UML metaclass owns this constraint? “The reducer Behavior must have two input ownedParameters and one output ownedParameter, where the type of the output …  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1763** Which UML metaclass owns this constraint? “The type of the object InputPin is the AssociationClass that owns the Association end that has the given qualifier Pr…  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1775** Which class of the fUML execution model is described as: “A(n) ____ is a proxy for a token that has been offered through a fork node. If the token is accepted t…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1777** Which UML metaclass owns this constraint? “The multiplicity of the object InputPin is 1..1.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1785** Which UML metaclass owns this constraint? “If a ____ has no expr, then it must have a single observation that is a DurationObservation.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1791** Which UML metaclass owns this constraint? “The multiplicity of the result OutputPin is 1..1”  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1794** Which UML metaclass owns this constraint? “A ____ can have at most one deep history Vertex.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1798** Which UML metaclass owns this constraint? “A ____ must only have a Classifier context, not a BehavioralFeature context.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1800** Which class of the fUML execution model is described as: “A(n) ____ is a call action activation for a call operation action.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1802** Which class of the fUML execution model is described as: “A(n) ____ is an evaluation whose specification is a literal null.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1803** Which UML metaclass owns this constraint? “An ____ may have incoming ActivityEdges only when it is owned by a StructuredActivityNode, and these edges must have …  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1805** A modeller needs an element that matches this description: “A(n) ____ is used to show which profiles have been applied to a package.” Which UML metaclass is it?…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1810** Which class of the fUML execution model is described as: “A(n) ____ is an evaluation whose specification is a literal string.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1817** Which UML metaclass owns this constraint? “A Parameter with direction other than inout must have exactly one ActivityParameterNode in an ____.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1821** Which statement best describes the UML metaclass ProtocolConformance?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1828** Which UML metaclass owns this constraint? “If onPort is not empty, the Port given by onPort must be an owned or inherited feature of the type of the target Inpu…  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1839** Which class of the fUML execution model is described as: “A(n) ____ is used to create objects that represent the execution of a behavior, the evaluation of a va…  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1840** Which UML metaclass owns this constraint? “The guard must contain only references to values local to the Lifeline on which it resides, or values global to the w…  
  corrected: Removed the constraint name, which revealed the owning metaclass.
- **#1845** Which class of the fUML execution model is described as: “A(n) ____ is a control node activation for a node that is a fork node.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1853** fUML adds this constraint to which UML metaclass? “A(n) ____ may be active, but cannot have a classifier behavior.”  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1858** Which property of ActivityNode is described as: “The ____ containing the ActivityNode, if it is directly owned by a(n) ____.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1862** Which class of the fUML execution model is described as: “A(n) ____ is a control node activation for a node that is an activity final node.”?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1869** Which UML metaclass owns this constraint? “A ____ has no state (doActivity) Behavior.”  
  corrected: Removed the constraint name, which revealed the owning metaclass. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#1871** Which UML metaclass owns this constraint? “The type of the result OutputPin is the same as the type of the inherited object InputPin.”  
  corrected: Removed the constraint name, which revealed the owning metaclass.

### UAF

- **#1** Which statement best describes the DMM element ServiceFunctionEdge?  
  removed: ambiguous: The DMM gives several elements (Process, ProcessEdge, ProcessOperation, ProcessUsage, ServiceFunctionEdge…) the same copied definition, so the question cannot have one right answer.
- **#18** A modeller in the Architecture Management viewpoint needs an element matching this definition: “An abstract type that represents a behavior or process (i.e. a F…  
  tidied: Removed stray markup or metamodel noise from the text. removed: ambiguous: The DMM gives several elements (Process, ProcessEdge, ProcessOperation, ProcessUsage, ServiceFunctionEdge…) the same copied definition, so the question cannot have one right answer.
- **#37** Which statement best describes the DMM element Person?  
  corrected: Distractor was a second, unblanked copy of the correct definition (two right answers). Replaced with the Post definition. corrected: Blank had been inserted inside a word.
- **#46** Which statement best describes the DMM element Effect?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#64** Which statement best describes the DMM element AssetRole?  
  corrected: Only the correct option contained a blank, which gave it away.
- **#73** Which statement best describes the DMM element ArchitectureMetadata?  
  corrected: Blank had been inserted inside a word.
- **#82** Which statement best describes the DMM element CapabilityDependency?  
  corrected: Definition was self-referential (“one CapabilityDependency is dependent from another”) and blanked only in the correct option.
- **#100** Which statement best describes the DMM element StrategicInformation?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#118** Which statement best describes the DMM element InformationModel?  
  corrected: Blank had been inserted inside a word. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”. removed: ambiguous: The DMM gives several elements (Process, ProcessEdge, ProcessOperation, ProcessUsage, ServiceFunctionEdge…) the same copied definition, so the question cannot have one right answer.
- **#127** Which statement best describes the DMM element AffectableElement?  
  corrected: Blank had been inserted inside a word.
- **#136** Which statement best describes the DMM element SecurityCategory?  
  corrected: Only the correct option contained a blank.
- **#208** Which statement best describes the DMM element ArchitecturalReference?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#217** Which statement best describes the DMM element Technology?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#225** Which UAF DMM element is defined as follows? “A type of a human being used to define the characteristics that need to be described for ActualPersons (e.g. prope…  
  corrected: Blank had been inserted inside a word.
- **#244** Which statement best describes the DMM element Organization?  
  corrected: Blank had been inserted mid-word (“____alResources”), which both mangled and identified the answer.
- **#253** Which statement best describes the DMM element Standard?  
  corrected: Blank had been inserted inside a word. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#271** Which statement best describes the DMM element Alias?  
  tidied: Removed stray markup or metamodel noise from the text. corrected: Blank had been inserted inside a word.
- **#289** Which statement best describes the DMM element StrategicExchange?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#328** A stakeholder’s concern is: “address the information perspective on operational, service, and resource architectures”. Which view specification addresses it?  
  de-hinted: Only the right answer contained “information”, a word from the question; distractors now share it.
- **#341** An architect needs a view that “allows analysis of an architecture’s information and data definition aspect, without consideration of implementation specific is…  
  de-hinted: Only the right answer contained “information”, a word from the question; distractors now share it. corrected: “Information: Resources Information” is also correct for this exact wording elsewhere, so it could not be a wrong answer here; replaced.
- **#346** A stakeholder’s concern is: “architecture release schedule”. Which view specification addresses it?  
  de-hinted: Only the right answer contained “architecture”, a word from the question; distractors now share it.
- **#353** An architect needs a view that “specifies traditional textual service policies that are constraints on the way that service specifications are implemented withi…  
  de-hinted: Only the right answer contained “constraints”, a word from the question; distractors now share it.
- **#359** An architect needs a view that “defines the underlying current and expected standards. Expected standards are those that can be reasonably forecast given the cu…  
  de-hinted: Only the right answer contained “standards”, a word from the question; distractors now share it.
- **#371** An architect needs a view that “shows the taxonomy of types of organizational resources”. Which UAF view specification fits best?  
  de-hinted: Only the right answer contained “taxonomy”, a word from the question; distractors now share it.
- **#382** A stakeholder’s concern is: “provides a central reference for a set of stakeholder needs expressed as requirements, their relationship (via traceability) to mor…  
  removed: self-referential: Only the right answer contained “requirements”, a word from the question.
- **#394** A stakeholder’s concern is: “alignment of architecture with architecture heuristics, guidelines and principles”. Which view specification addresses it?  
  removed: self-referential: Only the right answer contained “principles”, a word from the question.
- **#418** A stakeholder’s concern is: “typical organizational structure used to support a capability(ies)”. Which view specification addresses it?  
  de-hinted: Only the right answer contained “structure”, a word from the question; distractors now share it.
- **#437** An architect needs a view that “used to represent requirements, their properties, and relationships (trace, verify, satisfy, refine) between each other and to U…  
  removed: self-referential: Only the right answer contained “requirements”, a word from the question.
- **#460** A stakeholder’s concern is: “the communication of actual resource”. Which view specification addresses it?  
  de-hinted: Only the right answer contained “actual”, a word from the question; distractors now share it.
- **#485** An architect needs a view that “shows organizational structures and possible interactions between organizational resources”. Which UAF view specification fits b…  
  de-hinted: Only the right answer contained “structure”, a word from the question; distractors now share it.
- **#527** An architect needs a view that “allows analysis of an architecture’s information and data definition aspect, without consideration of implementation specific is…  
  de-hinted: Only the right answer contained “information”, a word from the question; distractors now share it. corrected: “Information: Operational Information” is also correct for this exact wording elsewhere, so it could not be a wrong answer here; replaced.
- **#551** An architect needs a view that “describes the ProjectActivities that are normally conducted in the course of projects to support capability(ies) and implement r…  
  de-hinted: Only the right answer contained “project”, a word from the question; distractors now share it.
- **#563** An architect needs a view that “addresses the deployment of capability(ies) to actual organizations over time”. Which UAF view specification fits best?  
  removed: self-referential: Only the right answer contained “deployment”, a word from the question.
- **#575** An architect needs a view that “provides a repository for human-related measures (i.e. quality objectives and performance criteria (HFI values)), targets and co…  
  removed: self-referential: Only the right answer contained “performance”, a word from the question.
- **#584** Which UAF viewpoint illustrates the logical, solution-independent architecture of the enterprise: the requirements, behaviour, structure and exchanges needed to…  
  corrected: Stem contained the answer word (“operational behaviour”).
- **#590** Which UAF viewpoint captures the solution architecture (organisational, software and artefact elements, capability configurations and natural elements) that imp…  
  corrected: Stem contained the answer word (“resources”).
- **#592** Which UAF viewpoint covers protected assets and enclaves, the hierarchy of assets and their owners, the controls placed on them and where they are located?  
  corrected: Stem contained the answer word (“security”).
- **#594** Which UAF viewpoint describes time-bounded endeavours and their milestones, how they deliver capabilities, the organisations contributing to them and the depend…  
  corrected: Stem contained the answer word (“projects”).
- **#596** Which UAF viewpoint covers technical and non-technical rules (such as doctrine and industry process conventions) governing the arrangement and interdependence o…  
  corrected: Stem contained the answer word (“standards”).
- **#598** Which UAF viewpoint supports analysis of specific, instantiated configurations, such as alternatives, what-if, trade-offs and V&V, showing expected or achieved …  
  corrected: Stem contained the answer words (“actual resource”).
- **#604** Which aspect (column, formerly 'model kind') of the UAF grid describes how elements (logical performers, systems, projects) break down into their constituent pa…  
  corrected: Stem contained the answer word (“structural”).
- **#606** Which aspect (column, formerly 'model kind') of the UAF grid describes the links, relationships and interactions between elements?  
  corrected: Stem contained the answer word (“connections”).
- **#610** Which aspect (column, formerly 'model kind') of the UAF grid captures how an element responds to events through its modes, conditions and transitions?  
  corrected: Stem contained the answer word (“state-based”).
- **#614** Which aspect (column, formerly 'model kind') of the UAF grid addresses the data-definition perspective, without implementation-specific issues?  
  corrected: Stem contained the answer word (“information”).
- **#617** What is the grid acronym for the Constraints aspect?  
  corrected: Duplicate option “Tr” replaced with “Pr”.
- **#648** In the UAF grid, which aspect (column) does the Services Connectivity view specification belong to?  
  removed: self-referential: The view name “Services Connectivity” already contains the answer “Connectivity”.
- **#652** In the UAF grid, which aspect (column) does the Project Processes view specification belong to?  
  removed: self-referential: The view name “Project Processes” already contains the answer “Processes”.
- **#656** In the UAF grid, which aspect (column) does the Resources Constraints view specification belong to?  
  removed: self-referential: The view name “Resources Constraints” already contains the answer “Constraints”.
- **#660** In the UAF grid, which aspect (column) does the Services Taxonomy view specification belong to?  
  removed: self-referential: The view name “Services Taxonomy” already contains the answer “Taxonomy”.
- **#664** In the UAF grid, which aspect (column) does the Resources Sequences view specification belong to?  
  removed: self-referential: The view name “Resources Sequences” already contains the answer “Sequences”.
- **#672** In the UAF grid, which aspect (column) does the Personnel Sequences view specification belong to?  
  removed: self-referential: The view name “Personnel Sequences” already contains the answer “Sequences”.
- **#676** In the UAF grid, which aspect (column) does the Security Traceability view specification belong to?  
  removed: self-referential: The view name “Security Traceability” already contains the answer “Traceability”.
- **#680** In the UAF grid, which aspect (column) does the Actual Resources Connectivity view specification belong to?  
  removed: self-referential: The view name “Actual Resources Connectivity” already contains the answer “Connectivity”.
- **#684** In the UAF grid, which aspect (column) does the Resources Taxonomy view specification belong to?  
  removed: self-referential: The view name “Resources Taxonomy” already contains the answer “Taxonomy”.
- **#688** In the UAF grid, which aspect (column) does the Strategic Roadmap: Phasing view specification belong to?  
  removed: self-referential: The view name “Strategic Roadmap: Phasing” already contains the answer “Roadmap”.
- **#691** In the UAF grid, which aspect (column) does the Actual Resources Traceability view specification belong to?  
  removed: self-referential: The view name “Actual Resources Traceability” already contains the answer “Traceability”.
- **#694** In the UAF grid, which aspect (column) does the Operational Processes view specification belong to?  
  removed: self-referential: The view name “Operational Processes” already contains the answer “Processes”.
- **#697** In the UAF grid, which aspect (column) does the Strategic States view specification belong to?  
  removed: self-referential: The view name “Strategic States” already contains the answer “States”.
- **#700** In the UAF grid, which aspect (column) does the Personnel Roadmap: Availability view specification belong to?  
  removed: self-referential: The view name “Personnel Roadmap: Availability” already contains the answer “Roadmap”.
- **#706** In the UAF grid, which aspect (column) does the Security Connectivity view specification belong to?  
  removed: self-referential: The view name “Security Connectivity” already contains the answer “Connectivity”.
- **#709** In the UAF grid, which aspect (column) does the Resources States view specification belong to?  
  removed: self-referential: The view name “Resources States” already contains the answer “States”.
- **#712** In the UAF grid, which aspect (column) does the Personnel Roadmap: Forecast view specification belong to?  
  removed: self-referential: The view name “Personnel Roadmap: Forecast” already contains the answer “Roadmap”.
- **#715** In the UAF grid, which aspect (column) does the Strategic Constraints view specification belong to?  
  removed: self-referential: The view name “Strategic Constraints” already contains the answer “Constraints”.
- **#718** In the UAF grid, which aspect (column) does the Personnel Constraints: Drivers view specification belong to?  
  removed: self-referential: The view name “Personnel Constraints: Drivers” already contains the answer “Constraints”.
- **#720** In the UAF grid, which aspect (column) does the Personnel Connectivity view specification belong to?  
  removed: self-referential: The view name “Personnel Connectivity” already contains the answer “Connectivity”.
- **#722** In the UAF grid, which aspect (column) does the Strategic Traceability view specification belong to?  
  removed: self-referential: The view name “Strategic Traceability” already contains the answer “Traceability”.
- **#724** In the UAF grid, which aspect (column) does the Strategic Roadmap: Deployment view specification belong to?  
  removed: self-referential: The view name “Strategic Roadmap: Deployment” already contains the answer “Roadmap”.
- **#726** In the UAF grid, which aspect (column) does the Personnel Processes view specification belong to?  
  removed: self-referential: The view name “Personnel Processes” already contains the answer “Processes”.
- **#728** In the UAF grid, which aspect (column) does the Resources Processes BPMN Semantics view specification belong to?  
  removed: self-referential: The view name “Resources Processes BPMN Semantics” already contains the answer “Processes”.
- **#730** In the UAF grid, which aspect (column) does the Operational Structure view specification belong to?  
  removed: self-referential: The view name “Operational Structure” already contains the answer “Structure”.
- **#732** In the UAF grid, which aspect (column) does the Resources Traceability view specification belong to?  
  removed: self-referential: The view name “Resources Traceability” already contains the answer “Traceability”.
- **#734** In the UAF grid, which aspect (column) does the Resources Structure view specification belong to?  
  removed: self-referential: The view name “Resources Structure” already contains the answer “Structure”.
- **#736** In the UAF grid, which aspect (column) does the Standards Taxonomy view specification belong to?  
  removed: self-referential: The view name “Standards Taxonomy” already contains the answer “Taxonomy”.
- **#738** In the UAF grid, which aspect (column) does the Project Traceability view specification belong to?  
  removed: self-referential: The view name “Project Traceability” already contains the answer “Traceability”.
- **#740** In the UAF grid, which aspect (column) does the Strategic Structure view specification belong to?  
  removed: self-referential: The view name “Strategic Structure” already contains the answer “Structure”.
- **#742** In the UAF grid, which aspect (column) does the Operational Sequences view specification belong to?  
  removed: self-referential: The view name “Operational Sequences” already contains the answer “Sequences”.
- **#744** In the UAF grid, which aspect (column) does the Standards Roadmap view specification belong to?  
  removed: self-referential: The view name “Standards Roadmap” already contains the answer “Roadmap”.
- **#746** In the UAF grid, which aspect (column) does the Operational Processes BPMN Semantics view specification belong to?  
  removed: self-referential: The view name “Operational Processes BPMN Semantics” already contains the answer “Processes”.
- **#748** In the UAF grid, which aspect (column) does the Strategic Taxonomy view specification belong to?  
  removed: self-referential: The view name “Strategic Taxonomy” already contains the answer “Taxonomy”.
- **#750** In the UAF grid, which aspect (column) does the Standards Structure view specification belong to?  
  removed: self-referential: The view name “Standards Structure” already contains the answer “Structure”.
- **#752** In the UAF grid, which aspect (column) does the Personnel Constraints: Competence view specification belong to?  
  removed: self-referential: The view name “Personnel Constraints: Competence” already contains the answer “Constraints”.
- **#754** In the UAF grid, which aspect (column) does the Architecture Constraints view specification belong to?  
  removed: self-referential: The view name “Architecture Constraints” already contains the answer “Constraints”.
- **#756** In the UAF grid, which aspect (column) does the Architecture Traceability view specification belong to?  
  removed: self-referential: The view name “Architecture Traceability” already contains the answer “Traceability”.
- **#758** In the UAF grid, which aspect (column) does the Project Connectivity view specification belong to?  
  removed: self-referential: The view name “Project Connectivity” already contains the answer “Connectivity”.
- **#760** In the UAF grid, which aspect (column) does the Project Taxonomy view specification belong to?  
  removed: self-referential: The view name “Project Taxonomy” already contains the answer “Taxonomy”.
- **#762** In the UAF grid, which aspect (column) does the Operational Connectivity view specification belong to?  
  removed: self-referential: The view name “Operational Connectivity” already contains the answer “Connectivity”.
- **#764** In the UAF grid, which aspect (column) does the Resources Roadmap: Forecast view specification belong to?  
  removed: self-referential: The view name “Resources Roadmap: Forecast” already contains the answer “Roadmap”.
- **#766** In the UAF grid, which aspect (column) does the Project Roadmap view specification belong to?  
  removed: self-referential: The view name “Project Roadmap” already contains the answer “Roadmap”.
- **#768** In the UAF grid, which aspect (column) does the Operational Taxonomy view specification belong to?  
  removed: self-referential: The view name “Operational Taxonomy” already contains the answer “Taxonomy”.
- **#770** In the UAF grid, which aspect (column) does the Personnel Roadmap: Evolution view specification belong to?  
  removed: self-referential: The view name “Personnel Roadmap: Evolution” already contains the answer “Roadmap”.
- **#772** In the UAF grid, which aspect (column) does the Personnel Structure view specification belong to?  
  removed: self-referential: The view name “Personnel Structure” already contains the answer “Structure”.
- **#774** In the UAF grid, which aspect (column) does the Services Traceability view specification belong to?  
  removed: self-referential: The view name “Services Traceability” already contains the answer “Traceability”.
- **#776** In the UAF grid, which aspect (column) does the Strategic Motivation view specification belong to?  
  removed: self-referential: The view name “Strategic Motivation” already contains the answer “Motivation”.
- **#778** In the UAF grid, which aspect (column) does the Services Processes BPMN Semantics view specification belong to?  
  removed: self-referential: The view name “Services Processes BPMN Semantics” already contains the answer “Processes”.
- **#780** In the UAF grid, which aspect (column) does the Security Constraints view specification belong to?  
  removed: self-referential: The view name “Security Constraints” already contains the answer “Constraints”.
- **#782** In the UAF grid, which aspect (column) does the Resources Processes view specification belong to?  
  removed: self-referential: The view name “Resources Processes” already contains the answer “Processes”.
- **#784** In the UAF grid, which aspect (column) does the Personnel States view specification belong to?  
  removed: self-referential: The view name “Personnel States” already contains the answer “States”.
- **#786** In the UAF grid, which aspect (column) does the Project Structure view specification belong to?  
  removed: self-referential: The view name “Project Structure” already contains the answer “Structure”.
- **#788** In the UAF grid, which aspect (column) does the Operational Traceability view specification belong to?  
  removed: self-referential: The view name “Operational Traceability” already contains the answer “Traceability”.
- **#790** In the UAF grid, which aspect (column) does the Personnel Constraints: Performance view specification belong to?  
  removed: self-referential: The view name “Personnel Constraints: Performance” already contains the answer “Constraints”.
- **#792** In the UAF grid, which aspect (column) does the Architecture Roadmap view specification belong to?  
  removed: self-referential: The view name “Architecture Roadmap” already contains the answer “Roadmap”.
- **#794** In the UAF grid, which aspect (column) does the Security Structure view specification belong to?  
  removed: self-referential: The view name “Security Structure” already contains the answer “Structure”.
- **#796** In the UAF grid, which aspect (column) does the Services Structure view specification belong to?  
  removed: self-referential: The view name “Services Structure” already contains the answer “Structure”.
- **#798** In the UAF grid, which aspect (column) does the Strategic Connectivity view specification belong to?  
  removed: self-referential: The view name “Strategic Connectivity” already contains the answer “Connectivity”.
- **#945** A stakeholder’s concern is: “reuse of architectures”. Which view specification addresses it?  
  de-hinted: Only the right answer contained “architecture”, a word from the question; distractors now share it.
- **#950** A stakeholder’s concern is: “standards that need to be taken in account to ensure the interoperability of the implementation of architectural elements”. Which v…  
  de-hinted: Only the right answer contained “standards”, a word from the question; distractors now share it.
- **#959** An architect needs a view that “identifies relevant architectural principles and other guidelines to be used in architecture development and evaluation”. Which …  
  removed: self-referential: Only the right answer contained “principles”, a word from the question.
- **#964** Which statement best describes the DMM element ProtocolStack?  
  corrected: Blank had been inserted inside a word. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#968** Which statement best describes the DMM element MapsToGoal?  
  de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.
- **#980** Which statement best describes the DMM element ActualRisk?  
  corrected: Blank had been inserted inside a word. de-hinted: “A ____” / “An ____” revealed whether the answer starts with a vowel; now “A(n) ____”.

