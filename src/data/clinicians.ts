/** Confirmed camp clinician profiles. Add further profiles as they are supplied. */
export interface Clinician {
	name: string;
	roles: string[];
	image: string;
	imageAlt: string;
	overview: string;
	experience: { value: string; label: string }[];
	details?: string[];
	quote?: string;
}

export const clinicians: Clinician[] = [
	{
		name: "Andy Glenn",
		roles: [
			"Lead Instructor",
			"Power 4 Conference Staff Umpire",
			"NCAA Umpire Training Clinician",
		],
		image: "/images/andy-glenn-portrait.webp",
		imageAlt: "Andy Glenn in umpire mask and black jacket making a call",
		overview:
			"Twenty-five years at the Division I level — Andy has seen it all, and this December he's bringing that experience to Panama City Beach to teach two-man mechanics, game management, and positioning from the highest levels of the college game.",
		experience: [
			{ value: "25", label: "Years of NCAA Division I baseball" },
			{ value: "16", label: "Division I conference tournaments" },
			{ value: "15", label: "Years as an NCAA training clinician" },
		],
		details: [
			"Staff umpire for multiple Division I conferences, including Power 4s.",
			"16 Division I conference tournaments and 1 Division I regional.",
			"NCAA umpire training clinician for 15 years.",
			"2002 graduate of the Jim Evans Academy of Professional Umpiring.",
		],
	},
	{
		name: "Nate Starr",
		roles: [
			"Owner, 850 Officials Association",
			"Panhandle Conference Coordinator",
			"NCAA Baseball Umpire",
		],
		image: "/images/nate-starr.webp",
		imageAlt: "Portrait of Nate Starr",
		overview:
			"Nate has worked at the high school, collegiate, and professional levels. Dedicated to recruiting, training, and mentoring officials, he emphasizes professionalism, integrity, preparation, and leadership on the field.",
		experience: [
			{ value: "24+", label: "Years in high school athletics" },
			{ value: "20+", label: "Years as an NCAA baseball umpire" },
			{ value: "6", label: "Years as a Minor League Baseball fill-in umpire" },
		],
		quote:
			"Officiating is more than making the right call. It's about integrity, preparation, leadership, and earning respect through professionalism.",
	},
	{
		name: "David Arrieta",
		roles: [
			"MLB Call-Up Umpire",
			"Triple-A Crew Chief",
			"2026 World Baseball Classic",
		],
		image: "/images/david-arrieta-portrait.webp",
		imageAlt: "Portrait of David Arrieta",
		overview:
			"David has officiated at the highest levels of baseball, from the Venezuelan Winter League and Minor League Baseball through the Caribbean Series and World Baseball Classic. He brings extensive experience in two-man mechanics, positioning, and game management to the camp.",
		experience: [
			{ value: "20+", label: "Years in Venezuelan Winter League" },
			{ value: "17", label: "Winter League championships" },
			{ value: "6", label: "Years as an MLB call-up umpire" },
		],
		details: [
			"Venezuelan Winter League: 15 years as crew chief and 7 Caribbean Series.",
			"Minor League Baseball: 14 years, including 9 at Triple-A and 7 as a Triple-A crew chief.",
			"NCAA Division I & II: assignments in the ACC, American Conference, and FCU.",
		],
	},
	{
		name: "Craig Mirr",
		roles: [
			"Current NCAA Division I Umpire — 4 staffs",
			"Former ACC Staff",
			"1991 Wendelstedt School graduate",
		],
		image: "/images/craig-mirr-portrait.webp",
		imageAlt: "Portrait of Craig Mirr wearing a pink collared shirt",
		overview:
			"With 36 years of umpiring experience, Craig has worked four NAIA World Series, multiple Division I conference tournaments, and multiple GHSA State Championships. He brings his knowledge of two-man mechanics, positioning, and game management to the December camp in Panama City Beach.",
		experience: [
			{ value: "36", label: "Years of umpiring" },
			{ value: "4", label: "NAIA World Series" },
			{ value: "4", label: "Current Division I staffs" },
		],
		details: [
			"Former ACC staff member; currently works on four Division I staffs.",
			"Multiple NCAA Division I conference tournament assignments and GHSA State Championships.",
			"1991 graduate of the Wendelstedt School for Umpires.",
		],
	},
	{
		name: "Scott Harris",
		roles: [
			"VP of Umpire Development, Perfect Game",
			"2022 JUCO World Series Umpire",
			"Former Panhandle Conference Umpire",
		],
		image: "/images/scott-harris-portrait.webp",
		imageAlt: "Portrait of Scott Harris in a navy suit and red tie",
		overview:
			"Scott has worked from high school to NCAA Division I. Twenty-nine years behind the plate and on the bases — he's bringing that experience to Panama City Beach to teach two-man mechanics, game management, and positioning from the highest levels of the amateur game.",
		experience: [
			{ value: "29", label: "Years of umpiring" },
			{ value: "2022", label: "JUCO World Series umpire" },
			{ value: "8", label: "NJCAA Region 8 / Florida JC state tournaments" },
		],
		details: [
			"Vice President of Umpire Development for Perfect Game National since January 1, 2022.",
			"High school to NCAA Division I non-conference, plus NJCAA and NAIA.",
			"Panhandle Conference umpire, 2007–2020.",
			"Umpired the 2022 JUCO World Series in Grand Junction, Colorado.",
			"11 FHSAA regional semifinals, 2 state semifinals, 3A championship (2013) and 2A championship (2018).",
			"WWBA World Championships in Jupiter (2014–2020).",
		],
	},
	{
		name: "Kevin Assmann",
		roles: [
			"ACCC Supervisor of Umpires",
			"SIAC Supervisor of Umpires",
			"Runs Next Level Umpire Camps",
		],
		image: "/images/kevin-assmann-portrait.webp",
		imageAlt: "Portrait of Kevin Assmann in a gray suit and red tie",
		overview:
			"Kevin has worked at the highest levels of college baseball and now assigns and develops umpires across multiple conferences. He runs several umpire camps every year with one mission: improve umpiring skills and promote umpires to a higher level.",
		experience: [
			{ value: "12", label: "Years as ACCC Supervisor of Umpires" },
			{ value: "7", label: "Years as SIAC Supervisor of Umpires" },
			{ value: "6", label: "NCAA regionals" },
		],
		details: [
			"ACCC Supervisor of Umpires for the last 12 years.",
			"SIAC Supervisor of Umpires for the last seven years.",
			"13 conference tournaments and 6 NCAA regionals.",
			"Runs several umpire camps every year — see nextlevelumpirecamps.com.",
		],
	},
	{
		name: "Denver Dangerfield",
		roles: [
			"Camp Host",
			"Professional Umpire — 8 Years",
			"Arizona Fall League",
		],
		image: "/images/denver-dangerfield-portrait.webp",
		imageAlt: "Denver Dangerfield in umpire gear, smiling on the field",
		overview:
			"Your host for the Two-Man Instructional Camp, Denver has worked at the highest levels of the game, with 11 years at the college level and 8 years at the professional level, including championship assignments in High-A, Double-A, and Triple-A.",
		experience: [
			{ value: "11", label: "Years at the college level" },
			{ value: "8", label: "Years at the professional level" },
			{ value: "3", label: "Minor League championships worked" },
		],
		details: [
			"Worked the championship in High-A, Double-A, and Triple-A.",
			"Assigned to the Arizona Fall League this past year.",
			"Worked the Conference Carolinas conference tournament.",
			"Perfect Game assignments in the Panhandle for the past five years.",
		],
	},
];
