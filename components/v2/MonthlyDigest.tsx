"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FOUNDERS } from "./coaches";
import "./digest.css";

/** The TrainerTwin video on YouTube (the same one the hero plays). */
const VIDEO_ID = "QMwjNj_gf3M";

const STORY_COUNT = 8;
const DURATION_MS = 3750;

/* The coaches' real photos, the same ones the world map shows. */
const COACH_FACES = FOUNDERS.slice(0, 12).map(
  (c) => `/v2/coaches/${c.photo}.jpg`,
);

const OLGA_AVATAR =
  "data:image/jpeg;base64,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";

const MAP_LAND_PATH =
  "M370,246L369,244L369,243L371,243L371,243L373,244L374,244L376,243L377,244L378,246L370,246ZM149,180L149,183L150,184L150,185L149,186L149,184L148,185L149,187L148,188L148,188L148,190L147,193L145,196L144,201L143,204L142,207L140,207L138,208L137,208L135,207L134,205L134,203L133,202L133,200L134,198L135,198L135,197L136,195L136,194L135,193L135,191L135,189L136,188L136,186L137,186L138,186L139,185L140,185L142,184L144,183L144,181L144,180L145,181L146,179L146,178L147,177L148,178L148,179ZM366,181L367,182L369,182L370,183L371,183L370,184L371,186L371,188L372,188L372,190L372,191L373,193L376,194L377,195L379,196L378,197L380,198L381,201L382,200L383,201L383,201L383,203L385,205L386,205L388,207L389,209L389,211L389,212L390,214L390,216L389,217L389,219L389,220L388,222L387,224L385,225L385,227L384,228L383,230L382,232L382,233L381,235L381,236L380,236L377,237L375,237L374,238L373,239L371,238L369,238L370,237L369,237L367,239L365,238L363,238L362,238L360,237L358,236L358,234L357,233L356,232L354,231L355,230L354,229L353,230L351,231L352,229L352,228L353,227L353,225L351,227L350,228L349,230L347,229L347,228L346,226L344,225L345,224L342,223L340,223L338,222L334,222L331,223L328,224L326,224L323,225L321,225L321,226L320,227L318,227L317,228L315,227L313,227L311,228L310,229L309,229L308,229L307,230L305,230L304,230L301,229L300,228L300,227L301,226L302,226L302,225L302,223L302,222L300,220L300,218L300,217L299,216L299,215L298,214L298,212L296,210L296,209L297,210L296,208L298,209L298,210L298,209L297,207L297,206L296,205L297,204L297,203L297,202L297,201L298,199L298,201L299,199L301,199L302,198L304,197L305,197L306,197L308,196L309,196L309,195L310,195L311,195L314,194L315,193L315,192L317,191L317,190L317,189L319,187L320,189L321,188L320,187L321,186L322,187L322,185L323,184L324,183L325,182L325,182L326,182L326,181L327,181L328,181L330,182L331,183L333,183L334,183L334,182L335,180L336,180L335,179L336,178L338,177L339,177L341,177L341,176L339,175L340,174L342,175L343,176L345,177L346,176L347,177L349,176L349,177L350,176L351,177L350,179L350,179L349,180L349,180L348,182L348,183L348,183L350,185L351,185L353,186L354,188L355,188L356,188L356,189L359,190L360,189L361,188L361,187L361,185L362,184L362,182L362,182L362,180L362,179L362,178L362,177L363,176L363,175L363,174L364,173L365,175L365,176L365,176L365,177L366,178L367,180ZM313,172L312,172L309,171L311,170L313,171L313,172ZM322,172L320,173L320,172L320,172L321,170L323,169L323,169L325,168L327,168L328,168L329,168L328,169L325,170L323,170ZM307,167L308,168L309,168L310,169L307,169L305,170L304,170L305,168L306,168ZM318,167L318,169L315,169L311,169L311,168L313,168L315,168L316,168ZM399,166L398,166L397,165L396,164L397,164L398,165ZM285,164L290,165L290,164L294,165L295,166L299,167L302,168L299,169L296,168L294,168L292,168L290,167L287,167L285,166L284,167L280,166L280,165L278,165L279,162L282,162L284,163L285,164ZM346,163L345,165L344,163L345,162L345,161L346,162ZM395,164L394,165L393,164L392,162L392,161L392,160L392,161L393,162L394,163L395,164ZM386,161L385,162L384,162L383,163L382,163L381,163L379,163L377,162L378,161L380,162L381,161L381,160L382,160L382,161L383,161L384,160L385,160L385,158L386,158L387,159L387,160ZM328,157L328,157L326,157L326,156L328,156ZM336,156L337,158L335,157L333,156L332,157L330,156L331,155L333,155ZM389,159L388,160L388,158L387,157L386,157L385,156L383,155L384,154L385,155L386,156L387,156L388,157L388,158ZM345,151L345,155L348,156L350,154L352,153L354,153L356,153L358,154L360,155L365,156L369,158L370,159L372,160L372,161L376,163L376,164L374,164L375,166L377,167L378,170L380,170L380,171L381,171L381,172L383,173L383,173L381,173L381,173L379,172L377,172L375,171L373,169L372,167L369,166L367,167L366,168L366,169L364,170L363,170L361,170L358,168L356,167L356,168L353,168L354,166L355,166L354,163L353,161L349,159L347,159L343,157L343,158L342,158L341,157L341,156L340,155L342,154L344,154L343,154L340,154L339,152L337,152L336,151L339,150L340,149L344,150ZM324,145L322,148L320,148L318,148L314,148L312,148L312,150L314,152L315,151L319,150L319,151L318,151L317,152L315,153L317,156L317,157L319,159L319,161L318,162L317,161L318,159L316,160L315,159L315,158L314,157L314,155L312,155L313,158L313,161L311,162L310,161L311,159L310,157L309,157L309,155L310,154L310,152L311,148L312,147L314,146L316,146L318,147L321,146L323,145ZM332,146L332,148L331,148L330,149L331,150L330,151L330,149L329,146L329,144L330,144L330,145L332,145ZM279,162L276,162L274,160L271,158L270,157L268,155L267,153L265,150L263,148L263,146L262,144L260,143L259,141L257,140L254,137L254,136L256,136L259,136L261,139L263,140L264,141L267,144L269,144L271,145L272,147L274,148L273,150L274,151L275,151L276,153L276,154L278,154L279,156L279,159ZM307,144L309,146L307,147L306,148L306,150L304,152L304,154L303,158L302,157L300,158L299,157L297,157L296,156L293,157L292,156L291,156L289,155L289,152L287,152L286,150L286,148L286,145L288,144L289,145L291,144L292,142L293,142L295,141L297,140L298,138L299,137L301,136L303,134L304,132L305,132L306,134L306,135L308,135L310,136L310,137L308,137L308,138L307,139L305,141L307,143ZM326,129L327,131L327,132L326,134L325,132L324,133L325,135L324,136L321,134L321,133L321,131L320,130L319,131L318,131L316,133L316,132L317,130L318,129L320,128L321,129L322,129L323,128L324,128L324,126L326,127L326,128ZM221,134L219,135L218,133L218,130L219,126L221,127L222,129L223,131L222,134ZM321,125L320,125L319,127L319,128L317,126L318,125L318,125L318,123L320,123L319,125L321,122ZM308,127L305,129L306,127L308,126L309,124L310,122L311,124L309,125ZM316,121L317,122L319,122L319,123L318,124L316,124L316,123L316,122ZM324,120L325,123L323,122L323,123L324,124L323,125L323,123L322,123L322,122L323,122L323,121L322,119L324,119ZM315,118L315,120L314,119L312,117L314,117ZM315,106L316,106L317,106L317,106L317,107L317,109L317,111L315,112L315,113L316,115L317,116L318,115L321,117L321,118L321,118L321,119L319,118L318,117L318,118L316,117L314,117L313,116L313,115L314,115L313,114L313,115L312,114L311,113L311,111L312,111L313,108L313,106ZM289,105L287,106L285,106L285,104L286,102L289,102L290,102L291,103L290,104ZM314,96L313,97L312,96L312,94L313,92L315,90L316,90L316,92ZM346,69L346,70L345,71L344,71L343,71L342,73L340,72L340,71L342,69L343,70L344,69ZM113,66L111,67L112,67L112,67L109,68L108,68L108,67L109,67L109,67L109,66L111,66ZM88,66L89,66L91,66L92,66L92,67L94,66L93,67L90,67L90,67L87,67ZM69,60L68,62L68,62L68,63L66,63L65,62L61,61L62,60L65,60L67,60ZM54,53L55,54L55,57L54,57L53,58L52,57L52,55L52,53L53,53ZM360,62L360,64L360,65L359,67L356,68L352,68L348,71L347,70L347,68L343,69L340,70L337,70L340,71L338,75L336,76L335,76L336,73L334,73L334,71L336,70L337,69L339,68L341,66L346,65L348,66L351,62L352,63L355,61L357,60L358,57L358,54L359,53L361,52L363,56L363,57L360,60ZM55,51L54,52L53,52L52,50L53,49L54,49ZM367,46L369,46L371,45L371,48L368,49L366,51L362,49L361,52L358,52L358,50L359,48L361,48L362,44L363,43L365,45ZM367,31L369,35L366,34L364,37L366,40L366,41L365,40L363,42L363,40L363,37L363,35L363,33L363,30L362,28L362,25L364,24L363,22L364,22L365,24L366,26L366,28ZM17,27L13,28L9,28L11,26L10,23L13,21L15,20L17,20L19,22L18,23L19,25ZM62,19L61,21L58,20L58,19L61,18ZM26,12L23,15L25,14L28,14L27,16L25,18L28,19L30,22L32,22L33,25L34,25L36,26L36,27L35,28L36,29L34,31L31,30L27,31L26,31L24,32L22,32L20,32L19,32L23,29L25,29L21,29L20,28L23,27L21,26L22,24L25,24L26,23L24,22L21,21L21,21L22,19L21,19L20,20L19,18L18,17L19,14L21,12L23,12ZM147,53L148,54L149,54L150,55L148,55L147,57L147,58L146,58L146,59L147,61L149,62L151,63L154,63L158,63L158,62L158,60L158,58L156,57L157,56L155,55L156,54L158,54L160,53L158,52L157,51L156,51L155,53L155,51L155,51L155,50L155,49L152,48L151,46L150,46L150,45L152,45L152,43L154,43L156,43L156,41L156,40L154,40L152,39L149,40L147,41L146,42L143,42L141,45L143,47L143,49L146,51ZM400,28L397,30L396,28L395,25L394,20L395,17L397,15L397,14L400,14L400,28ZM400,5L397,6L391,10L393,11L388,12L384,12L385,10L381,10L378,11L371,11L363,11L356,16L347,21L350,22L352,23L354,24L355,22L358,23L361,25L361,27L360,29L359,32L358,36L355,39L354,41L351,44L348,46L346,48L343,49L342,49L340,48L337,50L337,50L336,50L335,51L334,52L334,54L333,54L333,54L332,55L330,55L329,56L329,57L329,57L330,58L331,59L333,62L334,63L334,66L333,67L331,67L329,68L327,69L326,67L327,66L326,63L328,63L326,61L325,60L325,61L324,61L324,61L323,60L323,60L323,59L324,59L324,58L324,57L324,57L323,56L322,56L318,56L317,57L314,58L315,57L315,56L317,55L315,53L313,54L311,56L309,57L307,57L306,58L307,60L309,60L309,61L311,62L314,61L316,61L317,61L317,63L314,63L313,65L311,66L310,67L312,69L313,71L314,73L316,75L316,77L315,77L315,78L316,79L316,81L316,83L314,83L313,86L311,89L309,91L305,94L302,96L299,96L298,97L297,96L296,97L293,98L290,99L289,101L288,101L288,100L288,99L285,98L284,98L281,100L279,103L278,104L280,107L282,110L284,111L286,113L287,117L287,121L285,123L282,124L280,126L277,129L276,127L277,126L275,124L273,124L272,123L271,120L269,119L267,119L267,117L265,117L265,120L264,123L263,125L263,127L265,127L266,129L266,131L267,133L269,133L270,134L271,134L272,136L273,137L273,139L273,140L273,141L273,142L274,143L275,145L275,146L273,146L271,144L268,142L268,141L267,139L266,137L266,136L266,135L265,134L264,133L264,132L263,130L262,129L261,130L261,129L261,128L262,125L262,124L262,122L261,121L262,118L261,117L260,114L260,111L259,109L257,110L254,112L253,112L252,111L252,108L252,106L250,104L250,103L249,102L247,101L247,99L247,98L246,97L245,96L243,96L243,97L242,98L242,97L241,98L241,97L240,97L239,98L238,98L235,99L235,100L234,102L230,103L228,106L226,107L224,109L224,110L223,111L220,111L219,112L219,113L219,116L219,118L218,121L218,124L217,125L216,126L217,127L215,128L214,129L213,130L211,128L210,125L209,122L208,121L207,119L206,116L206,115L204,111L203,107L202,104L202,101L201,99L198,100L196,100L193,97L195,96L194,95L191,93L189,93L189,91L187,89L183,90L179,90L176,90L171,90L169,89L166,89L165,86L164,85L162,86L160,87L157,86L155,84L152,84L151,82L149,78L148,79L146,78L146,79L144,79L145,80L144,80L145,82L146,84L147,85L148,86L149,87L149,87L149,88L149,89L150,90L150,90L151,91L151,89L151,88L152,88L153,89L153,90L152,91L153,92L153,92L153,93L155,92L157,92L158,92L160,91L161,89L163,88L164,87L164,87L164,88L163,89L164,91L165,92L166,93L168,93L169,94L170,95L171,96L172,96L172,97L171,98L170,99L169,99L169,101L168,101L167,102L167,103L167,104L167,105L166,105L164,105L164,107L163,107L162,107L161,108L161,109L160,109L159,109L157,110L156,110L154,110L154,112L154,112L152,113L148,114L146,116L145,116L144,116L143,117L141,117L139,118L139,118L138,118L138,118L137,119L136,119L135,119L134,119L133,118L133,117L133,116L132,114L132,113L132,113L132,112L132,112L132,111L132,110L131,109L131,108L130,107L128,105L128,103L126,102L125,101L124,99L123,97L123,96L122,93L121,93L120,92L119,91L119,90L118,89L118,89L117,87L115,85L114,83L113,83L113,82L114,81L114,80L114,80L113,81L113,83L112,84L111,84L111,84L110,82L108,79L108,79L109,82L110,84L112,88L113,89L113,90L116,93L115,93L115,95L118,97L118,97L119,100L119,100L119,103L120,105L121,106L122,107L123,109L124,112L125,113L128,115L130,116L131,118L132,118L133,119L133,120L133,121L132,121L133,122L134,122L134,123L135,124L136,124L139,124L141,123L143,123L144,123L145,122L146,122L147,122L148,122L149,121L151,121L151,121L151,121L151,123L151,124L151,125L150,127L149,130L148,133L146,136L144,139L141,142L139,144L135,146L133,148L130,151L130,152L129,152L128,153L127,154L126,155L126,156L125,157L125,159L124,159L123,162L123,164L124,164L124,165L124,166L124,167L124,168L125,170L125,172L126,173L127,174L127,176L127,178L127,182L127,183L127,184L126,186L124,187L122,188L120,189L117,192L116,192L114,194L113,195L113,196L114,198L115,199L115,200L115,200L115,202L115,203L115,204L115,205L114,206L112,206L109,208L108,208L109,209L109,210L109,211L108,212L108,214L107,215L106,217L105,217L104,218L104,219L102,221L100,223L98,225L96,226L94,227L93,227L93,228L91,227L90,228L87,227L86,227L85,227L83,228L81,229L79,230L78,230L77,229L76,229L75,228L75,228L75,227L75,226L74,224L75,224L75,222L73,220L72,218L72,218L71,215L69,213L68,212L67,209L67,208L66,204L66,201L66,200L65,199L64,197L62,194L62,193L60,191L60,189L60,187L60,185L61,183L61,182L62,180L62,179L64,178L64,177L65,175L64,174L64,173L63,171L63,170L63,169L63,168L63,166L62,165L61,163L61,163L61,162L60,160L58,158L56,155L54,154L53,151L53,150L54,150L54,148L55,146L54,146L55,143L55,141L54,140L53,140L53,138L52,138L52,137L50,138L49,138L48,139L46,139L45,137L44,136L43,134L41,134L39,134L37,134L35,135L31,136L30,137L28,138L26,137L25,137L23,137L22,137L19,137L17,138L15,138L15,138L14,138L12,137L10,136L8,134L6,133L5,133L4,132L2,130L2,130L2,128L1,127L0,126L0,87L0,87L1,87L2,84L3,83L5,83L7,82L8,81L10,79L10,76L11,74L11,73L12,71L15,70L16,69L18,67L19,65L20,65L22,66L24,66L27,67L28,67L30,66L32,65L34,64L36,63L40,63L44,63L45,63L47,62L50,62L51,63L52,63L55,62L56,62L56,63L58,62L58,63L57,64L57,65L58,66L58,68L56,69L57,70L58,70L58,71L59,72L62,72L63,72L65,73L68,74L69,76L71,76L74,77L77,78L78,78L79,77L79,75L79,74L81,73L83,72L86,73L87,74L87,74L88,74L91,74L91,75L94,75L96,76L99,76L100,77L102,76L103,75L105,75L106,75L107,77L107,76L109,76L111,77L112,76L113,75L113,75L113,74L114,72L114,72L114,72L115,70L116,68L116,68L116,66L117,65L116,64L117,63L115,64L113,63L112,64L108,65L106,63L104,63L103,64L102,65L99,63L97,63L95,61L94,60L95,58L93,57L96,55L100,54L101,53L105,53L108,52L110,51L114,51L118,52L122,53L124,53L126,53L129,52L130,51L129,49L128,49L126,48L125,48L123,46L120,45L118,43L120,43L121,41L120,40L124,39L124,39L121,39L120,39L118,40L116,40L114,41L114,42L115,43L118,43L117,44L115,44L111,45L110,45L111,44L108,43L108,43L111,42L110,41L106,41L106,40L104,40L103,42L101,43L101,44L100,44L100,44L99,47L98,48L97,50L98,51L98,52L100,53L100,53L97,53L96,54L94,55L93,54L93,54L92,54L91,53L88,54L89,55L88,56L87,56L86,54L85,55L86,56L87,57L86,58L87,59L88,60L88,61L86,60L87,62L86,62L86,64L85,64L83,63L82,61L82,59L81,58L80,57L79,56L79,56L79,56L78,55L77,54L78,52L78,52L78,51L77,51L76,50L75,50L73,49L72,48L70,47L68,46L68,46L67,45L67,44L66,43L65,44L64,44L64,43L64,43L65,43L63,42L61,43L61,44L61,45L62,46L64,47L65,49L68,51L70,51L70,52L70,52L72,53L73,54L75,55L76,55L75,56L74,55L72,55L71,56L72,57L72,58L71,58L70,60L69,60L69,60L70,58L70,58L69,57L68,55L67,55L67,54L65,54L64,53L63,53L61,52L59,50L57,49L56,46L55,46L53,45L52,46L51,47L50,47L48,48L43,48L40,48L40,50L40,51L37,53L34,53L34,54L33,55L32,57L33,58L31,60L31,61L29,62L28,63L25,63L22,63L21,64L20,65L19,65L18,64L17,63L15,62L14,63L13,63L12,63L12,61L12,60L11,59L10,58L11,57L12,56L12,55L12,54L12,53L12,52L12,51L12,50L11,49L14,47L17,47L20,47L22,48L24,48L28,48L29,46L30,42L27,39L26,38L22,37L22,35L25,35L29,35L28,33L30,34L36,32L36,30L38,30L40,29L41,29L44,25L47,24L49,24L49,24L51,24L51,24L53,23L52,22L52,21L51,19L51,17L52,16L52,16L54,16L55,15L57,14L57,16L56,16L57,17L58,17L57,18L57,18L55,20L56,21L56,22L58,22L58,23L60,23L62,22L64,23L65,24L67,23L71,22L74,21L76,21L76,22L78,22L79,21L82,20L82,18L82,17L83,15L85,14L87,16L89,16L89,14L89,13L89,13L87,12L87,11L90,10L93,10L95,10L98,10L100,9L98,8L94,8L90,9L86,9L84,8L82,7L83,5L82,3L83,2L85,0L85,0L118,0L118,0L119,0L119,0L400,0ZM80,0L79,1L74,3L72,6L74,8L76,9L74,11L72,12L71,16L69,18L67,18L65,20L63,20L62,18L60,15L58,12L57,10L52,13L49,14L46,12L45,10L44,4L46,3L52,1L54,0L80,0Z";

const MAP_PINS = [
  [18, 24.5],
  [32.3, 28.8],
  [74.6, 10.6],
  [46.8, 41.1],
  [61.6, 51.1],
  [161.1, 90],
  [213, 118.4],
  [274, 145.4],
  [369.7, 236.5],
  [97.8, 209.5],
] as const;

function TrainerTwinMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 441 441"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20 0L421 0A20 20 0 0 1 441 20L441 127A20 20 0 0 1 421 147L314 147A20 20 0 0 0 294 167L294 274A20 20 0 0 0 314 294L421 294A20 20 0 0 1 441 314L441 421A20 20 0 0 1 421 441L314 441A20 20 0 0 1 294 421L294 314A20 20 0 0 0 274 294L167 294A20 20 0 0 0 147 314L147 421A20 20 0 0 1 127 441L20 441A20 20 0 0 1 0 421L0 314A20 20 0 0 1 20 294L127 294A20 20 0 0 0 147 274L147 167A20 20 0 0 0 127 147L20 147A20 20 0 0 1 0 127L0 20A20 20 0 0 1 20 0Z" />
    </svg>
  );
}

interface MonthlyDigestStoriesProps {
  className?: string;
  onClose: () => void;
}

export function MonthlyDigestStories({
  className = "",
  onClose,
}: MonthlyDigestStoriesProps) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      ? true
      : false,
  );
  const [held, setHeld] = useState(false);
  const [progress, setProgress] = useState(0);

  const elapsedRef = useRef(0);
  const startRef = useRef<number | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const swipedRef = useRef(false);
  const phoneRef = useRef<HTMLElement>(null);

  const go = useCallback((nextIdx: number) => {
    if (nextIdx < 0) nextIdx = 0;
    if (nextIdx >= STORY_COUNT) {
      setIdx(STORY_COUNT - 1);
      elapsedRef.current = DURATION_MS;
      setProgress(100);
      setPaused(true);
      return;
    }
    setIdx(nextIdx);
    elapsedRef.current = 0;
    startRef.current = performance.now();
    setProgress(0);
  }, []);

  // Lock body scroll and focus story container on mount
  useEffect(() => {
    phoneRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Auto-advance timer (matches DURATION = 3750ms)
  useEffect(() => {
    if (paused || held) {
      startRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (startRef.current === null) {
        startRef.current = now;
      }
      elapsedRef.current += now - startRef.current;
      startRef.current = now;

      if (elapsedRef.current >= DURATION_MS) {
        if (idx < STORY_COUNT - 1) {
          go(idx + 1);
          return;
        } else {
          elapsedRef.current = DURATION_MS;
          setProgress(100);
          setPaused(true);
          return;
        }
      }

      setProgress(Math.min(100, (elapsedRef.current / DURATION_MS) * 100));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, held, idx, go]);

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(idx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(idx - 1);
      } else if (e.key === " ") {
        if (e.target instanceof HTMLElement && e.target.closest("button, a"))
          return;
        e.preventDefault();
        setPaused((p) => {
          if (
            p &&
            idx === STORY_COUNT - 1 &&
            elapsedRef.current >= DURATION_MS
          ) {
            go(0);
          }
          return !p;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [idx, go, onClose]);

  /* Closes the stories, then lets the link carry on to the form: the page's own
     eased scroll takes it from there. */
  const handleBuildClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.stopPropagation();
    onClose();
  };

  return (
    <div
      className={`v2d-backdrop ${className}`.trim()}
      role="dialog"
      aria-modal="true"
      aria-label="TrainerTwin digest, November 2026"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="v2d-shell">
        <button
          type="button"
          className="v2d-arrow v2d-prev"
          aria-label="Previous story"
          disabled={idx === 0}
          onClick={() => go(idx - 1)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <main
          ref={phoneRef}
          tabIndex={-1}
          className="v2d-phone"
          style={{ outline: "none" }}
          aria-roledescription="carousel"
          aria-label="TrainerTwin digest, November 2026"
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            swipedRef.current = false;
            if (!(e.target instanceof Element) || e.target.closest("a, button"))
              return;
            swipeStartRef.current = { x: e.clientX, y: e.clientY };
            setHeld(true);
          }}
          onPointerUp={(e) => {
            if (!e.isPrimary) return;
            const s = swipeStartRef.current;
            swipeStartRef.current = null;
            setHeld(false);
            if (!s) return;
            const dx = e.clientX - s.x;
            const dy = e.clientY - s.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
              swipedRef.current = true;
              go(idx + (dx < 0 ? 1 : -1));
            }
          }}
          onPointerCancel={() => {
            swipeStartRef.current = null;
            setHeld(false);
          }}
          onScrollCapture={(e) => {
            if (
              e.target instanceof HTMLElement &&
              e.target.matches(".v2d-card.on")
            ) {
              setPaused(true);
            }
          }}
          onClick={(e) => {
            if (
              swipedRef.current ||
              e.detail === 0 ||
              !(e.target instanceof Element) ||
              !e.target.closest(".v2d-card.on") ||
              e.target.closest("a, button")
            )
              return;
            const { left, width } = e.currentTarget.getBoundingClientRect();
            go(idx + (e.clientX - left < width / 2 ? -1 : 1));
          }}
        >
          {/* Progress bars */}
          <div className="v2d-bars" aria-hidden="true">
            {Array.from({ length: STORY_COUNT }).map((_, i) => (
              <div key={i} className={`v2d-bar ${i < idx ? "done" : ""}`}>
                <i
                  style={{
                    width: i < idx ? "100%" : i === idx ? `${progress}%` : "0%",
                  }}
                />
              </div>
            ))}
          </div>

          {/* Topline */}
          <div className="v2d-topline">
            <div className="brand" aria-label="TrainerTwin">
              <TrainerTwinMark className="tt-mark" />
              <span className="tt-word">TrainerTwin</span>
            </div>
            <div className="top-r">
              <a
                className="mini-cta"
                href="#build"
                style={{
                  visibility: idx === STORY_COUNT - 1 ? "hidden" : "visible",
                }}
                onClick={handleBuildClick}
              >
                Build your twin today <span>→</span>
              </a>
              <button
                className="pause-btn"
                type="button"
                aria-pressed={paused}
                aria-label={paused ? "Play" : "Pause"}
                onClick={(e) => {
                  e.stopPropagation();
                  setPaused((p) => {
                    if (
                      p &&
                      idx === STORY_COUNT - 1 &&
                      elapsedRef.current >= DURATION_MS
                    ) {
                      go(0);
                    }
                    return !p;
                  });
                }}
              >
                {paused ? "▶" : "❚❚"}
              </button>
              <button
                className="close-btn"
                type="button"
                aria-label="Close monthly digest"
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
              >
                ✕
              </button>
            </div>
          </div>

          {/* 1. Cover */}
          <section
            className={`v2d-card c1 ${idx === 0 ? "on" : ""}`}
            tabIndex={0}
            aria-label="1 of 8: Cover"
            aria-hidden={idx !== 0}
          >
            <div className="issue">
              <span className="chip">November 2026</span>
              <span className="chip">30-second read</span>
            </div>
            <h1 className="cover-h">
              20+
              <br />
              coaches
              <br />
              <em>in 50 days.</em>
            </h1>
            <div className="cover-sub">
              AI twins <i>·</i> Roleplays <i>·</i> Practice
            </div>
            <p className="cover-p">
              For sales, communication and career coaches.
            </p>
            <div className="grow" />
            <div className="cover-foot">
              <div className="cover-logo">
                <TrainerTwinMark />
                <span>TrainerTwin</span>
              </div>
              <div className="hint">Tap to start →</div>
            </div>
          </section>

          {/* 2. Numbers */}
          <section
            className={`v2d-card c4 ${idx === 1 ? "on" : ""}`}
            tabIndex={0}
            aria-label="2 of 8: The twins, by niche"
            aria-hidden={idx !== 1}
          >
            <div className="kicker">Live demos</div>
            <div className="headrow">
              <div className="big">20+</div>
              <p>
                coaches in our first 50 days, each with an AI twin trained on
                their methods, voice and style.
              </p>
            </div>
            <div
              className="faces"
              aria-label="Photos of coaches with demo twins"
            >
              {COACH_FACES.map((src, i) => (
                <span className="face" key={i}>
                  <img src={src} alt="" loading="lazy" />
                </span>
              ))}
              <span className="face more">+6</span>
            </div>
            <div className="nchips">
              <span>Sales</span>
              <span>Communication</span>
              <span>Career &amp; leadership</span>
              <span>Technical education</span>
            </div>
            <figure className="map">
              <svg
                viewBox="0 0 400 246"
                role="img"
                aria-label="Map of where the coaches are based: Ireland, UK, Sweden, Switzerland, Italy, UAE, South Africa, India, Singapore and Australia"
              >
                <path className="land" d={MAP_LAND_PATH} />
                {MAP_PINS.map(([cx, cy], i) => (
                  <g
                    className="pin"
                    transform={`translate(${cx},${cy})`}
                    key={i}
                  >
                    <circle className="ring" r="9" />
                    <circle className="dot" r="4.5" />
                  </g>
                ))}
              </svg>
              <figcaption>
                Ireland · UK · Sweden · Switzerland · Italy · UAE · South Africa
                · India · Singapore · Australia
              </figcaption>
            </figure>
            <div className="grow" />
          </section>

          {/* 3. First client */}
          <section
            className={`v2d-card c2 ${idx === 2 ? "on" : ""}`}
            tabIndex={0}
            aria-label="3 of 8: Our first client"
            aria-hidden={idx !== 2}
          >
            <div className="kicker">Our first client</div>
            <h2>Meet Olga, our first client.</h2>
            <p className="small">
              Olga Sinenko is a sales coach. These are her WhatsApp messages to
              our team while building her twin.
            </p>
            <div className="wa">
              <div className="wa-head">
                <img
                  className="avatar photo"
                  src={OLGA_AVATAR}
                  alt="Olga Sinenko"
                />
                <div>
                  <strong>Olga Sinenko</strong>
                  <small>Sales coach · client</small>
                </div>
                <span className="wa-tag">WhatsApp</span>
              </div>
              <div className="chat">
                <div className="msg">
                  Finished 1 hour calibration <time>7:46 PM</time>
                </div>
                <div className="msg">
                  That was pretty good <time>7:46 PM</time>
                </div>
                <div className="msg">
                  I finished 2 sessions <time>6:58 PM</time>
                </div>
                <div className="msg">
                  Feels good enough to be honest <time>6:58 PM</time>
                  <span className="heart" aria-label="reacted with a heart">
                    ♥
                  </span>
                </div>
              </div>
            </div>
            <div className="grow" />
          </section>

          {/* 4. Olga's AI twin */}
          <section
            className={`v2d-card c7 ${idx === 3 ? "on" : ""}`}
            tabIndex={0}
            aria-label="4 of 8: Olga's AI twin"
            aria-hidden={idx !== 3}
          >
            <div className="kicker">Olga&apos;s AI twin</div>
            <div className="twin-hero">
              <div className="twin-pic">
                <img src={OLGA_AVATAR} alt="Olga Sinenko's AI twin" />
                <span className="twin-badge">AI twin</span>
              </div>
              <div>
                <strong>Olga Sinenko</strong>
                <span>Sales coach · objections and client roleplays</span>
              </div>
            </div>
            <h2>Her clients came straight to her twin, and wanted more.</h2>
            <div className="tstats">
              <div className="tstat2">
                <span className="tn">30+</span>
                <span>
                  screenshots uploaded in under 48 hours, asking her twin how to{" "}
                  <b>handle objections</b>
                </span>
              </div>
              <div className="tstat2">
                <span className="tn">
                  +60<small>min</small>
                </span>
                <span>
                  One learner <b>used up all her minutes</b> and wanted more, so
                  Olga topped her up
                </span>
              </div>
            </div>
            <div className="thread">
              <div className="th-head">
                Olga &amp; the TrainerTwin team · WhatsApp
              </div>
              <div className="tm me">
                A learner has used all her minutes but is still actively using
                the twin. Add more?
              </div>
              <div className="tm">Let&apos;s give her more</div>
              <div className="tm me">Added 60 more mins ✅</div>
              <div className="tm">
                I&apos;ll even ask her to record a voice note
              </div>
              <div className="tm">
                For now I can see the usage myself, right?
              </div>
              <div className="tm me">Sure you can</div>
            </div>
          </section>

          {/* 5. How your twin is built */}
          <section
            className={`v2d-card c3 ${idx === 4 ? "on" : ""}`}
            tabIndex={0}
            aria-label="5 of 8: Meet your twin in 7 days"
            aria-hidden={idx !== 4}
          >
            <div className="kicker">How your twin is built</div>
            <h2>
              Meet your twin <em className="hl">in 7 days.</em>
            </h2>
            <div
              className="cover-sub"
              style={{ fontSize: "20px", marginTop: "-6px" }}
            >
              Build <i>·</i> Calibrate <i>·</i> Deploy
            </div>
            <div className="stages">
              <div className="stage">
                <div className="st-img">
                  <img
                    src="/v2/digest/st-pyramid.jpg"
                    alt="Coaching methodology mapped as a pyramid of beliefs, topics, situations and moves"
                  />
                </div>
                <div className="st-txt">
                  <span className="st-n">01 · Build</span>
                  <b>Methodology deciphered</b>
                  <span>
                    Your coaching mapped into beliefs, topics, situations and
                    moves.
                  </span>
                </div>
              </div>
              <div className="stage">
                <div className="st-img">
                  <img
                    src="/v2/digest/st-accuracy.jpg"
                    alt="Overall accuracy 89%, turns that felt like you"
                  />
                </div>
                <div className="st-txt">
                  <span className="st-n">02 · Calibrate</span>
                  <b>Twin ready for calibration</b>
                  <span>You review its answers until they feel like you.</span>
                </div>
              </div>
              <div className="stage">
                <div className="st-img">
                  <img
                    src="/v2/digest/st-assign.jpg"
                    alt="Twin menu with Assign highlighted"
                  />
                </div>
                <div className="st-txt">
                  <span className="st-n">03 · Deploy</span>
                  <b>Assign and share</b>
                  <span>
                    Give your clients access and they start practicing.
                  </span>
                </div>
              </div>
            </div>
            <div className="grow" />
          </section>

          {/* 6. How the twin works */}
          <section
            className={`v2d-card c6 ${idx === 5 ? "on" : ""}`}
            tabIndex={0}
            aria-label="6 of 8: How the twin works"
            aria-hidden={idx !== 5}
          >
            <div className="kicker">How the twin works</div>
            <h2>Fast, in your voice, and only your answers.</h2>
            <div className="speed">
              <div>
                <span className="was">~5s</span>
                <small>reply time today</small>
              </div>
              <span className="arrow" aria-hidden="true">
                →
              </span>
              <div>
                <span className="now">~3s</span>
                <small>optimised, rolling out</small>
              </div>
            </div>
            <ul className="facts">
              <li>
                <b>20–30 seconds</b> of your recording is enough to clone your
                voice.
              </li>
              <li>
                <b>Answers only from your material.</b> Questions outside it are
                referred back to you, never made up.
              </li>
              <li>
                <b>Goes live only after you approve it.</b> 3 independent AI
                judges score sample conversations first.
              </li>
            </ul>
          </section>

          {/* 7. Roleplays */}
          <section
            className={`v2d-card c8 ${idx === 6 ? "on" : ""}`}
            tabIndex={0}
            aria-label="7 of 8: Roleplays"
            aria-hidden={idx !== 6}
          >
            <div className="kicker">Roleplays</div>
            <h2>
              Practice before the <em className="hl">real conversation.</em>
            </h2>
            <div
              className="cover-sub"
              style={{ fontSize: "20px", marginTop: "-6px" }}
            >
              Create <i>·</i> Design <i>·</i> Practice
            </div>
            <div className="stages">
              <div className="stage">
                <div className="st-img">
                  <img
                    src="/v2/digest/rp-personas.jpg"
                    alt="Client personas with their own voices"
                  />
                </div>
                <div className="st-txt">
                  <span className="st-n">01 · Create</span>
                  <b>Personas your clients face</b>
                  <span>
                    Buyers, interviewers or prospects, each with their own
                    voice.
                  </span>
                </div>
              </div>
              <div className="stage">
                <div className="st-img">
                  <img
                    src="/v2/digest/rp-scenario.jpg"
                    alt="Roleplay scenario: objections after the presentation"
                    style={{ objectPosition: "center top" }}
                  />
                </div>
                <div className="st-txt">
                  <span className="st-n">02 · Design</span>
                  <b>Scenarios from your playbook</b>
                  <span>
                    Like objections after a presentation, or the first call
                    after an ad.
                  </span>
                </div>
              </div>
              <div className="stage">
                <div className="st-img">
                  <img
                    src="/v2/digest/rp-practice.jpg"
                    alt="Start a practice session with a brief"
                  />
                </div>
                <div className="st-txt">
                  <span className="st-n">03 · Practice</span>
                  <b>Clients practice anytime</b>
                  <span>
                    They read the brief, hit start and talk it through out loud.
                  </span>
                </div>
              </div>
            </div>
            <div className="grow" />
          </section>

          {/* 8. CTA */}
          <section
            className={`v2d-card c5 ${idx === 7 ? "on" : ""}`}
            tabIndex={0}
            aria-label="8 of 8: Get your twin and roleplays"
            aria-hidden={idx !== 7}
          >
            <div className="kicker">Want one for your coaching?</div>
            <h2>Get your AI twin and practice roleplays.</h2>
            <p>
              A twin that answers your clients 24/7, plus roleplays they can
              practice between sessions. See how it&apos;s built, or tell us
              about your coaching to get started.
            </p>
            <div className="grow" />
            <div className="ctas">
              <a className="btn" href="#build" onClick={handleBuildClick}>
                Build your twin today <span>→</span>
              </a>
              <a
                className="btn ghost"
                href={`https://youtu.be/${VIDEO_ID}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                ▶ Know how it is built <span>→</span>
              </a>
            </div>
          </section>
        </main>

        <button
          type="button"
          className="v2d-arrow v2d-next"
          aria-label="Next story"
          disabled={idx === STORY_COUNT - 1}
          onClick={() => go(idx + 1)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
