// ===== CELPIP VOCAB BUILDER - PWA =====

// ===== WORD DATABASE =====
const CELPIP_WORDS = [
  {word:"Abundant",pos:"Adjective",meaning:"Existing or available in large quantities; plentiful",example:"Canada has abundant natural resources including forests and minerals.",alts:["The garden had an abundant supply of fresh vegetables.","Job opportunities are abundant in the tech sector."],synonyms:["Plentiful","Ample","Copious"],diff:"intermediate",cat:"Descriptions",hi:"प्रचुर (Prachur)",gu:"પુષ્કળ (Pushkal)"},
  {word:"Accommodate",pos:"Verb",meaning:"To provide lodging or room for; to adjust to fit",example:"The hotel can accommodate up to 500 guests for the conference.",alts:["We need to accommodate different learning styles in our classroom.","The schedule was changed to accommodate everyone's availability."],synonyms:["House","Lodge","Adapt"],diff:"intermediate",cat:"General",hi:"समायोजित करना (Samayojit karna)",gu:"સમાવવું (Samāvvũ)"},
  {word:"Acquire",pos:"Verb",meaning:"To gain possession of something; to learn or develop a skill",example:"She worked hard to acquire fluency in English before her CELPIP test.",alts:["The company plans to acquire a smaller competitor.","Children acquire language skills naturally through exposure."],synonyms:["Obtain","Gain","Attain"],diff:"intermediate",cat:"Academic",hi:"प्राप्त करना (Prapt karna)",gu:"પ્રાપ્ત કરવું (Prāpt karvũ)"},
  {word:"Adequate",pos:"Adjective",meaning:"Sufficient for a specific requirement; acceptable",example:"Make sure you have adequate preparation time before the examination.",alts:["The apartment has adequate space for a small family.","Her English skills were adequate for daily communication."],synonyms:["Sufficient","Enough","Satisfactory"],diff:"intermediate",cat:"Descriptions",hi:"पर्याप्त (Paryapt)",gu:"પૂરતું (Pūrtũ)"},
  {word:"Adversity",pos:"Noun",meaning:"A difficult or unpleasant situation; hardship",example:"Many immigrants show remarkable strength in the face of adversity.",alts:["She overcame adversity to become a successful doctor.","Times of adversity reveal a person's true character."],synonyms:["Hardship","Difficulty","Misfortune"],diff:"advanced",cat:"General",hi:"विपत्ति (Vipatti)",gu:"વિપત્તિ (Vipatti)"},
  {word:"Advocate",pos:"Verb/Noun",meaning:"To publicly support or recommend; a person who supports a cause",example:"She advocates for better healthcare services in rural communities.",alts:["He is a strong advocate for environmental protection.","The organization advocates equal rights for all citizens."],synonyms:["Support","Champion","Promote"],diff:"intermediate",cat:"Academic",hi:"समर्थन करना (Samarthan karna)",gu:"હિમાયત કરવી (Himāyat karvī)"},
  {word:"Ambiguous",pos:"Adjective",meaning:"Open to more than one interpretation; not clear",example:"The instructions were ambiguous, so many students made mistakes.",alts:["His response was deliberately ambiguous to avoid commitment.","Ambiguous language in contracts can lead to legal disputes."],synonyms:["Vague","Unclear","Equivocal"],diff:"advanced",cat:"Academic",hi:"अस्पष्ट (Aspasht)",gu:"અસ્પષ્ટ (Aspasht)"},
  {word:"Anticipate",pos:"Verb",meaning:"To expect or predict something; to look forward to",example:"We anticipate a large number of applicants for this position.",alts:["I anticipate that the project will be completed by Friday.","She couldn't anticipate the challenges of living abroad."],synonyms:["Expect","Foresee","Predict"],diff:"intermediate",cat:"General",hi:"प्रत्याशा करना (Pratyasha karna)",gu:"અપેક્ષા રાખવી (Apekshā rākhvī)"},
  {word:"Appreciate",pos:"Verb",meaning:"To recognize the value of something; to be grateful for",example:"I really appreciate your help with my immigration paperwork.",alts:["Over time, you will appreciate the beauty of this city.","We appreciate your patience during this busy period."],synonyms:["Value","Cherish","Be grateful"],diff:"basic",cat:"Emotions",hi:"सराहना (Sarahna)",gu:"કદર કરવી (Kadar karvī)"},
  {word:"Articulate",pos:"Verb/Adjective",meaning:"To express clearly; having the ability to speak fluently",example:"It's important to articulate your ideas clearly during the CELPIP speaking test.",alts:["She is very articulate and expresses complex ideas simply.","He struggled to articulate his feelings about the situation."],synonyms:["Express","Eloquent","Fluent"],diff:"advanced",cat:"Academic",hi:"स्पष्ट रूप से कहना (Spasht roop se kahna)",gu:"સ્પષ્ટ રીતે કહેવું (Spasht rīte kahevũ)"},
  {word:"Benchmark",pos:"Noun",meaning:"A standard or point of reference against which things may be compared",example:"The CELPIP score serves as a benchmark for English proficiency in Canada.",alts:["This year's sales figures set a new benchmark for the company.","The school uses national standards as benchmarks for student performance."],synonyms:["Standard","Reference","Criterion"],diff:"intermediate",cat:"Business",hi:"मानदंड (Maandand)",gu:"માપદંડ (Māpdaṇḍ)"},
  {word:"Beneficial",pos:"Adjective",meaning:"Resulting in good; favorable or advantageous",example:"Regular reading in English is extremely beneficial for vocabulary building.",alts:["Exercise is beneficial for both physical and mental health.","The trade agreement proved beneficial for both countries."],synonyms:["Advantageous","Helpful","Useful"],diff:"intermediate",cat:"Descriptions",hi:"लाभदायक (Labhdayak)",gu:"ફાયદાકારક (Fāydākārak)"},
  {word:"Collaborate",pos:"Verb",meaning:"To work jointly with others on an activity or project",example:"The team members collaborate effectively to complete the project on time.",alts:["Scientists from different countries collaborate on climate research.","We need to collaborate with the marketing department on this campaign."],synonyms:["Cooperate","Partner","Work together"],diff:"intermediate",cat:"Business",hi:"सहयोग करना (Sahyog karna)",gu:"સહયોગ કરવો (Sahyog karvo)"},
  {word:"Comprehensive",pos:"Adjective",meaning:"Including all or nearly all elements; thorough",example:"The doctor ordered a comprehensive blood test to check for any issues.",alts:["Our company provides comprehensive training for new employees.","She wrote a comprehensive guide about Canadian immigration."],synonyms:["Thorough","Complete","Extensive"],diff:"intermediate",cat:"Academic",hi:"व्यापक (Vyapak)",gu:"વ્યાપક (Vyāpak)"},
  {word:"Consensus",pos:"Noun",meaning:"A general agreement among a group of people",example:"The committee reached a consensus on the new workplace policy.",alts:["There is a growing consensus that climate change is a serious threat.","After hours of discussion, the team finally reached a consensus."],synonyms:["Agreement","Accord","Unity"],diff:"advanced",cat:"Business",hi:"सहमति (Sahmati)",gu:"સર્વસંમતિ (Sarvasanmati)"},
  {word:"Consequence",pos:"Noun",meaning:"A result or effect of an action or situation",example:"Missing too many classes can have serious consequences on your grades.",alts:["One consequence of the new law is increased paperwork.","She accepted the consequences of her decision without complaint."],synonyms:["Result","Outcome","Effect"],diff:"intermediate",cat:"General",hi:"परिणाम (Parinaam)",gu:"પરિણામ (Pariṇām)"},
  {word:"Contribute",pos:"Verb",meaning:"To give something in order to help achieve or provide something",example:"Volunteers contribute their time and skills to help the community.",alts:["Each team member should contribute ideas during brainstorming.","Immigration contributes significantly to Canada's economic growth."],synonyms:["Give","Donate","Provide"],diff:"intermediate",cat:"General",hi:"योगदान देना (Yogdan dena)",gu:"યોગદાન આપવું (Yogdān āpvũ)"},
  {word:"Controversy",pos:"Noun",meaning:"Disagreement or argument about something important",example:"The new immigration policy sparked controversy among community leaders.",alts:["The decision to close the park caused considerable controversy.","Despite the controversy, the project moved forward as planned."],synonyms:["Dispute","Debate","Disagreement"],diff:"advanced",cat:"General",hi:"विवाद (Vivad)",gu:"વિવાદ (Vivād)"},
  {word:"Crucial",pos:"Adjective",meaning:"Of great importance; decisive or critical",example:"Time management is crucial for success in the CELPIP test.",alts:["Your support was crucial in helping us meet the deadline.","It's crucial to read the instructions carefully before starting."],synonyms:["Critical","Essential","Vital"],diff:"intermediate",cat:"Descriptions",hi:"महत्वपूर्ण (Mahatvapurn)",gu:"નિર્ણાયક (Nirṇāyak)"},
  {word:"Deliberate",pos:"Adj/Verb",meaning:"Done consciously and intentionally; to think carefully",example:"Her choice of words was deliberate and well-thought-out.",alts:["The jury will deliberate before reaching a verdict.","It was not an accident; it was a deliberate act."],synonyms:["Intentional","Planned","Consider"],diff:"intermediate",cat:"Descriptions",hi:"जानबूझकर (Jaanboojhkar)",gu:"ઇરાદાપૂર્વક (Irādāpūrvak)"},
  {word:"Diligent",pos:"Adjective",meaning:"Having or showing care and effort in one's work or duties",example:"Diligent students who practice daily tend to score higher on CELPIP.",alts:["She was diligent about checking every detail of the report.","His diligent efforts at learning English paid off."],synonyms:["Hardworking","Industrious","Meticulous"],diff:"intermediate",cat:"Descriptions",hi:"मेहनती (Mehnati)",gu:"મહેનતુ (Mahentu)"},
  {word:"Diverse",pos:"Adjective",meaning:"Showing a great deal of variety; very different",example:"Canada is known for its diverse population and multicultural communities.",alts:["The company hires people from diverse backgrounds.","Toronto offers diverse dining options from around the world."],synonyms:["Varied","Mixed","Assorted"],diff:"intermediate",cat:"Descriptions",hi:"विविध (Vividh)",gu:"વિવિધ (Vividh)"},
  {word:"Elaborate",pos:"Adj/Verb",meaning:"Detailed and complicated; to develop or explain in detail",example:"Could you please elaborate on your experience working in customer service?",alts:["The wedding had elaborate decorations throughout the venue.","He elaborated on his plan during the presentation."],synonyms:["Detailed","Complex","Expand"],diff:"intermediate",cat:"Academic",hi:"विस्तार से बताना (Vistar se batana)",gu:"વિસ્તારથી સમજાવવું (Vistārthī samjāvvũ)"},
  {word:"Empathy",pos:"Noun",meaning:"The ability to understand and share the feelings of another",example:"Showing empathy towards others is an important social skill in Canada.",alts:["A good doctor shows empathy towards patients.","Empathy helps build stronger relationships with coworkers."],synonyms:["Understanding","Compassion","Sensitivity"],diff:"intermediate",cat:"Emotions",hi:"सहानुभूति (Sahanubhuti)",gu:"સહાનુભૂતિ (Sahānubhūti)"},
  {word:"Emphasize",pos:"Verb",meaning:"To give special importance or attention to something",example:"I want to emphasize the importance of practicing English every day.",alts:["The teacher emphasized that grammar is essential for writing.","The manager emphasized safety procedures during the orientation."],synonyms:["Stress","Highlight","Underline"],diff:"intermediate",cat:"Academic",hi:"जोर देना (Zor dena)",gu:"ભાર મૂકવો (Bhār mūkvo)"},
  {word:"Enhance",pos:"Verb",meaning:"To improve the quality, value, or extent of something",example:"Reading newspapers daily will enhance your English vocabulary.",alts:["The new software will enhance our productivity.","Adding spices can enhance the flavor of any dish."],synonyms:["Improve","Boost","Augment"],diff:"intermediate",cat:"General",hi:"बढ़ाना (Badhana)",gu:"વધારવું (Vadhārvũ)"},
  {word:"Establish",pos:"Verb",meaning:"To set up or create something on a firm or permanent basis",example:"They plan to establish a new community center for immigrants.",alts:["It's important to establish good habits from the beginning.","The company was established in 1995 in Vancouver."],synonyms:["Create","Found","Set up"],diff:"intermediate",cat:"Business",hi:"स्थापित करना (Sthapit karna)",gu:"સ્થાપિત કરવું (Sthāpit karvũ)"},
  {word:"Evaluate",pos:"Verb",meaning:"To judge or determine the significance, worth, or quality of",example:"The examiner will evaluate your speaking skills during the CELPIP test.",alts:["We need to evaluate the proposals before making a decision.","Teachers evaluate students' progress through regular assessments."],synonyms:["Assess","Judge","Appraise"],diff:"intermediate",cat:"Academic",hi:"मूल्यांकन करना (Mulyankan karna)",gu:"મૂલ્યાંકન કરવું (Mūlyānkan karvũ)"},
  {word:"Exaggerate",pos:"Verb",meaning:"To represent something as being larger or worse than it really is",example:"Don't exaggerate your work experience on your resume.",alts:["He tends to exaggerate when telling stories.","The media sometimes exaggerates the severity of weather events."],synonyms:["Overstate","Inflate","Embellish"],diff:"intermediate",cat:"General",hi:"अतिशयोक्ति करना (Atishayokti karna)",gu:"અતિશયોક્તિ કરવી (Atishayokti karvī)"},
  {word:"Feasible",pos:"Adjective",meaning:"Possible and practical to do easily or conveniently",example:"The plan to expand the business to other provinces is feasible.",alts:["Is it feasible to complete the project within two weeks?","Solar energy is becoming a more feasible option for homeowners."],synonyms:["Possible","Practical","Viable"],diff:"advanced",cat:"Business",hi:"संभव (Sambhav)",gu:"શક્ય (Shakya)"},
  {word:"Fluctuate",pos:"Verb",meaning:"To rise and fall irregularly in number or amount",example:"Gas prices tend to fluctuate depending on the season.",alts:["Her mood seemed to fluctuate throughout the day.","Exchange rates fluctuate based on market conditions."],synonyms:["Vary","Change","Oscillate"],diff:"advanced",cat:"Business",hi:"उतार-चढ़ाव होना (Utar-chadhav hona)",gu:"વધઘટ થવી (Vadhghat thavī)"},
  {word:"Fundamental",pos:"Adjective",meaning:"Forming a necessary base or core; of central importance",example:"Learning basic grammar is fundamental to mastering any language.",alts:["Freedom of speech is a fundamental right in Canada.","Understanding customer needs is fundamental to business success."],synonyms:["Essential","Basic","Core"],diff:"intermediate",cat:"Academic",hi:"मौलिक (Maulik)",gu:"મૂળભૂત (Mūḷbhūt)"},
  {word:"Genuine",pos:"Adjective",meaning:"Truly what something is said to be; authentic and sincere",example:"Her genuine interest in helping others makes her a great volunteer.",alts:["Is this a genuine leather bag or synthetic?","He showed genuine concern for his colleague's wellbeing."],synonyms:["Authentic","Real","Sincere"],diff:"intermediate",cat:"Descriptions",hi:"असली (Asli)",gu:"અસલી (Aslī)"},
  {word:"Gratitude",pos:"Noun",meaning:"The quality of being thankful; readiness to show appreciation",example:"I would like to express my gratitude to everyone who supported me.",alts:["She felt deep gratitude towards her English teacher.","A simple thank-you note can show your gratitude effectively."],synonyms:["Thankfulness","Appreciation","Gratefulness"],diff:"intermediate",cat:"Emotions",hi:"कृतज्ञता (Kritagyta)",gu:"કૃતજ્ઞતા (Kṛutajñatā)"},
  {word:"Hesitate",pos:"Verb",meaning:"To pause before saying or doing something, often due to uncertainty",example:"Don't hesitate to ask questions if you don't understand something.",alts:["She hesitated before accepting the job offer in a new city.","If you see something suspicious, don't hesitate to call the police."],synonyms:["Pause","Waver","Delay"],diff:"intermediate",cat:"Actions",hi:"हिचकिचाना (Hichkichana)",gu:"અચકાવું (Achkāvũ)"},
  {word:"Illustrate",pos:"Verb",meaning:"To explain or make something clear by using examples",example:"Let me illustrate my point with a real-life example.",alts:["The graph illustrates the growth in population over the last decade.","She used diagrams to illustrate complex scientific concepts."],synonyms:["Demonstrate","Show","Depict"],diff:"intermediate",cat:"Academic",hi:"चित्रित करना (Chitrit karna)",gu:"સમજાવવું (Samjāvvũ)"},
  {word:"Implement",pos:"Verb",meaning:"To put a decision, plan, or agreement into effect",example:"The government plans to implement new immigration policies next year.",alts:["We need to implement the changes before the deadline.","The school implemented a new anti-bullying program."],synonyms:["Execute","Apply","Carry out"],diff:"intermediate",cat:"Business",hi:"लागू करना (Lagoo karna)",gu:"અમલમાં મૂકવું (Amalmā mūkvũ)"},
  {word:"Implication",pos:"Noun",meaning:"The conclusion drawn from something not explicitly stated",example:"The implication of the new law is that more people will qualify for citizenship.",alts:["She didn't understand the full implications of signing the contract.","The study has important implications for public health policy."],synonyms:["Consequence","Suggestion","Inference"],diff:"advanced",cat:"Academic",hi:"निहितार्थ (Nihitarth)",gu:"સૂચિતાર્થ (Sūchitārth)"},
  {word:"Inevitable",pos:"Adjective",meaning:"Certain to happen; unavoidable",example:"Change is inevitable when you move to a new country.",alts:["Traffic delays are inevitable during rush hour.","It was inevitable that technology would transform education."],synonyms:["Unavoidable","Certain","Inescapable"],diff:"advanced",cat:"Descriptions",hi:"अनिवार्य (Anivary)",gu:"અનિવાર્ય (Anivārya)"},
  {word:"Influence",pos:"Noun/Verb",meaning:"The power to have an effect on people or things",example:"Social media has a significant influence on how people communicate.",alts:["Parents have a strong influence on their children's development.","Weather can influence your mood and energy levels."],synonyms:["Impact","Effect","Sway"],diff:"intermediate",cat:"General",hi:"प्रभाव (Prabhav)",gu:"પ્રભાવ (Prabhāv)"},
  {word:"Initiative",pos:"Noun",meaning:"The ability to assess and start things independently",example:"Taking initiative at work shows your employer that you are motivated.",alts:["The government launched a new initiative to support small businesses.","She showed great initiative by organizing the community cleanup."],synonyms:["Drive","Enterprise","Plan"],diff:"intermediate",cat:"Business",hi:"पहल (Pahal)",gu:"પહેલ (Pahel)"},
  {word:"Integrate",pos:"Verb",meaning:"To combine or become part of a group",example:"New immigrants often find it challenging to integrate into Canadian society.",alts:["The company plans to integrate the two departments.","Learning the local language helps you integrate more quickly."],synonyms:["Combine","Merge","Assimilate"],diff:"intermediate",cat:"General",hi:"एकीकरण करना (Ekikaran karna)",gu:"સંકલિત કરવું (Sankalit karvũ)"},
  {word:"Interpret",pos:"Verb",meaning:"To explain the meaning of something; to understand in a particular way",example:"People may interpret the same message differently based on their culture.",alts:["The translator helped interpret the doctor's instructions.","How do you interpret the results of this survey?"],synonyms:["Explain","Translate","Understand"],diff:"intermediate",cat:"Academic",hi:"व्याख्या करना (Vyakhya karna)",gu:"અર્થઘટન કરવું (Arthghaṭan karvũ)"},
  {word:"Justify",pos:"Verb",meaning:"To show or prove to be right or reasonable",example:"You need to justify your answer with specific examples in the CELPIP writing test.",alts:["The results justify the investment we made in the project.","How can you justify spending so much on advertising?"],synonyms:["Validate","Defend","Explain"],diff:"intermediate",cat:"Academic",hi:"उचित ठहराना (Uchit thahrana)",gu:"ન્યાયી ઠેરવવું (Nyāyī ṭhervvũ)"},
  {word:"Meticulous",pos:"Adjective",meaning:"Showing great attention to detail; very careful and precise",example:"She is meticulous about checking her writing for grammar errors.",alts:["The architect was meticulous in his building designs.","Meticulous planning ensured the event went smoothly."],synonyms:["Thorough","Careful","Precise"],diff:"advanced",cat:"Descriptions",hi:"सूक्ष्म (Sookshm)",gu:"ઝીણવટભર્યું (Zīṇvaṭbharyũ)"},
  {word:"Negotiate",pos:"Verb",meaning:"To discuss something in order to reach an agreement",example:"It's common to negotiate your salary when you receive a job offer.",alts:["The two countries are negotiating a new trade agreement.","She successfully negotiated a better price for the apartment."],synonyms:["Bargain","Discuss","Mediate"],diff:"intermediate",cat:"Business",hi:"बातचीत करना (Baatcheet karna)",gu:"વાટાઘાટ કરવી (Vāṭāghāṭ karvī)"},
  {word:"Obstacle",pos:"Noun",meaning:"A thing that blocks one's way or prevents progress",example:"Language barriers can be a major obstacle for new immigrants.",alts:["Despite many obstacles, she completed her degree.","The biggest obstacle to success is often self-doubt."],synonyms:["Barrier","Hurdle","Hindrance"],diff:"intermediate",cat:"General",hi:"बाधा (Badha)",gu:"અવરોધ (Avrodh)"},
  {word:"Perceive",pos:"Verb",meaning:"To become aware of something; to regard in a particular way",example:"How others perceive you often depends on your communication skills.",alts:["Children perceive the world differently than adults.","The public perceived the new policy as unfair."],synonyms:["Notice","Observe","View"],diff:"advanced",cat:"Academic",hi:"अनुभव करना (Anubhav karna)",gu:"અનુભવવું (Anubhavvũ)"},
  {word:"Persevere",pos:"Verb",meaning:"To continue doing something despite difficulty",example:"If you persevere with your studies, you will definitely improve your English.",alts:["She persevered through years of hard work to become a doctor.","It's important to persevere even when learning feels slow."],synonyms:["Persist","Continue","Endure"],diff:"intermediate",cat:"Actions",hi:"दृढ़ रहना (Dridh rahna)",gu:"ખંત રાખવી (Khant rākhvī)"},
  {word:"Perspective",pos:"Noun",meaning:"A particular way of thinking about something; a point of view",example:"Living in a multicultural city gives you a broader perspective on life.",alts:["Try to see the situation from her perspective.","Travel changes your perspective on many things."],synonyms:["Viewpoint","Outlook","Standpoint"],diff:"intermediate",cat:"Academic",hi:"दृष्टिकोण (Drishtikon)",gu:"દૃષ્ટિકોણ (Dṛushṭikoṇ)"},
  {word:"Predominant",pos:"Adjective",meaning:"Present as the strongest or main element",example:"English and French are the predominant languages spoken in Canada.",alts:["Agriculture is the predominant industry in that region.","The predominant color in her paintings is blue."],synonyms:["Dominant","Main","Chief"],diff:"advanced",cat:"Descriptions",hi:"प्रमुख (Pramukh)",gu:"પ્રબળ (Prabaḷ)"},
  {word:"Privilege",pos:"Noun",meaning:"A special right or advantage available only to a particular group",example:"It is a privilege to live in a peaceful and democratic country like Canada.",alts:["Having access to quality education is a privilege.","She considered it a privilege to work with such talented people."],synonyms:["Advantage","Benefit","Right"],diff:"intermediate",cat:"General",hi:"विशेषाधिकार (Visheshadhikar)",gu:"વિશેષાધિકાર (Visheshādhikār)"},
  {word:"Profound",pos:"Adjective",meaning:"Very great or intense; having deep insight",example:"Moving to a new country has a profound impact on a person's identity.",alts:["The book had a profound effect on how she viewed education.","His speech made a profound impression on the audience."],synonyms:["Deep","Intense","Significant"],diff:"advanced",cat:"Descriptions",hi:"गहन (Gahan)",gu:"ગહન (Gahan)"},
  {word:"Relevant",pos:"Adjective",meaning:"Closely connected or appropriate to what is being considered",example:"Make sure to include relevant work experience on your job application.",alts:["Is this information relevant to our discussion?","The course covers topics that are relevant to everyday life."],synonyms:["Applicable","Pertinent","Related"],diff:"intermediate",cat:"Academic",hi:"प्रासंगिक (Prasangik)",gu:"સુસંગત (Susangat)"},
  {word:"Resilient",pos:"Adjective",meaning:"Able to recover quickly from difficult conditions",example:"Immigrants are often incredibly resilient people who adapt to new challenges.",alts:["Children are remarkably resilient and bounce back from setbacks.","A resilient economy can withstand financial downturns."],synonyms:["Strong","Tough","Adaptable"],diff:"advanced",cat:"Descriptions",hi:"लचीला (Lacheela)",gu:"સ્થિતિસ્થાપક (Sthitisthāpak)"},
  {word:"Significant",pos:"Adjective",meaning:"Large enough to be important or noticeable",example:"There has been a significant increase in the number of CELPIP test takers.",alts:["She made a significant contribution to the research project.","The price difference is not significant."],synonyms:["Important","Notable","Considerable"],diff:"intermediate",cat:"Descriptions",hi:"महत्वपूर्ण (Mahatvapurn)",gu:"મહત્વપૂર્ણ (Mahatvapūrṇ)"},
  {word:"Simultaneously",pos:"Adverb",meaning:"At the same time",example:"She managed to work and study simultaneously while raising her children.",alts:["The event was broadcast simultaneously in English and French.","Multiple projects were running simultaneously in the office."],synonyms:["Concurrently","At once","Together"],diff:"advanced",cat:"General",hi:"एक साथ (Ek saath)",gu:"એક સાથે (Ek sāthe)"},
  {word:"Substantial",pos:"Adjective",meaning:"Of considerable importance, size, or worth",example:"They received a substantial amount of funding for the community project.",alts:["She has substantial experience in project management.","The new evidence was substantial enough to reopen the case."],synonyms:["Considerable","Significant","Large"],diff:"intermediate",cat:"Descriptions",hi:"पर्याप्त (Paryapt)",gu:"નોંધપાત્ર (Nondhpātra)"},
  {word:"Sustainable",pos:"Adjective",meaning:"Able to be maintained; environmentally responsible",example:"Canada is investing in sustainable energy sources like wind and solar power.",alts:["We need to find a sustainable solution to the housing crisis.","The company adopted sustainable business practices."],synonyms:["Viable","Maintainable","Eco-friendly"],diff:"intermediate",cat:"General",hi:"टिकाऊ (Tikau)",gu:"ટકાઉ (Ṭakāu)"},
  {word:"Thorough",pos:"Adjective",meaning:"Complete with regard to every detail; very careful",example:"A thorough review of your writing will help you catch errors before submitting.",alts:["The police conducted a thorough investigation.","She did a thorough job cleaning the entire house."],synonyms:["Comprehensive","Exhaustive","Detailed"],diff:"intermediate",cat:"Descriptions",hi:"पूर्ण (Purn)",gu:"સંપૂર્ણ (Sampūrṇ)"},
  {word:"Tolerance",pos:"Noun",meaning:"Willingness to accept behavior and beliefs different from one's own",example:"Tolerance and respect for diversity are core Canadian values.",alts:["The school promotes tolerance among students of all backgrounds.","Building tolerance takes time and open-mindedness."],synonyms:["Acceptance","Open-mindedness","Patience"],diff:"intermediate",cat:"Emotions",hi:"सहनशीलता (Sahanshilta)",gu:"સહિષ્ણુતા (Sahishṇutā)"},
  {word:"Transition",pos:"Noun/Verb",meaning:"The process of changing from one state to another",example:"The transition from one country to another can be both exciting and challenging.",alts:["She made a smooth transition from student to professional.","The company is in transition as it moves to remote work."],synonyms:["Change","Shift","Move"],diff:"intermediate",cat:"General",hi:"परिवर्तन (Parivartan)",gu:"સંક્રમણ (Sankramaṇ)"},
  {word:"Transparent",pos:"Adjective",meaning:"Easy to perceive or detect; open and honest",example:"The government should be transparent about its decision-making process.",alts:["The company maintains transparent communication with employees.","Clear glass is transparent, allowing light to pass through."],synonyms:["Clear","Open","Honest"],diff:"intermediate",cat:"Descriptions",hi:"पारदर्शी (Pardarshi)",gu:"પારદર્શક (Pārdarsak)"},
  {word:"Unanimous",pos:"Adjective",meaning:"Fully in agreement; with everyone's consent",example:"The decision to hire her was unanimous among the interview panel.",alts:["The board reached a unanimous vote on the new proposal.","There was unanimous support for the community garden project."],synonyms:["United","Agreed","Harmonious"],diff:"advanced",cat:"Descriptions",hi:"सर्वसम्मत (Sarvasammat)",gu:"સર્વસંમત (Sarvasammat)"},
  {word:"Undertake",pos:"Verb",meaning:"To commit oneself to and begin a task or project",example:"She decided to undertake a new training program to improve her skills.",alts:["The city will undertake major road repairs this summer.","Before you undertake this project, make sure you have the resources."],synonyms:["Begin","Embark on","Take on"],diff:"intermediate",cat:"Actions",hi:"हाथ में लेना (Hath mein lena)",gu:"હાથ ધરવું (Hāth dharvũ)"},
  {word:"Versatile",pos:"Adjective",meaning:"Able to adapt to many different functions or activities",example:"Being versatile in your skills makes you more attractive to employers.",alts:["This versatile kitchen tool can chop, blend, and mix.","She is a versatile musician who plays five instruments."],synonyms:["Adaptable","Flexible","Multi-skilled"],diff:"intermediate",cat:"Descriptions",hi:"बहुमुखी (Bahumukhi)",gu:"બહુમુખી (Bahumukhī)"},
  {word:"Vivid",pos:"Adjective",meaning:"Producing powerful feelings or strong, clear images in the mind",example:"She gave a vivid description of her life back in her home country.",alts:["The sunset painted the sky in vivid shades of orange and pink.","He has vivid memories of his childhood in India."],synonyms:["Bright","Clear","Striking"],diff:"intermediate",cat:"Descriptions",hi:"ज्वलंत (Jwalant)",gu:"આબેહૂબ (Ābehūb)"},
  {word:"Vulnerable",pos:"Adjective",meaning:"Susceptible to physical or emotional harm",example:"New immigrants can be vulnerable to scams if they are not careful.",alts:["Children are especially vulnerable to the effects of pollution.","The old bridge is vulnerable to damage from heavy floods."],synonyms:["Exposed","At risk","Defenseless"],diff:"intermediate",cat:"Descriptions",hi:"कमजोर (Kamzor)",gu:"સંવેદનશીલ (Sanvedanshīl)"},
  {word:"Widespread",pos:"Adjective",meaning:"Found or distributed over a large area or among many people",example:"There is widespread agreement that education is essential for success.",alts:["The use of smartphones has become widespread across all age groups.","Widespread flooding affected many communities in the province."],synonyms:["Extensive","Common","Pervasive"],diff:"intermediate",cat:"Descriptions",hi:"व्यापक (Vyapak)",gu:"વ્યાપક (Vyāpak)"},
];

const DAILY_WORDS = [
  {word:"Greet",pos:"Verb",meaning:"To say hello or welcome someone",example:"Always greet your coworkers when you arrive at work.",alts:["She greeted the guests with a warm smile.","It's polite to greet your neighbors."],synonyms:["Welcome","Salute","Acknowledge"],diff:"basic",cat:"Everyday",hi:"अभिवादन करना (Abhivadan karna)",gu:"અભિવાદન કરવું (Abhivādan karvũ)"},
  {word:"Request",pos:"Noun/Verb",meaning:"An act of asking politely for something",example:"I would like to make a request for a window seat on the flight.",alts:["She requested a day off from work.","Your request has been approved by the manager."],synonyms:["Ask","Appeal","Petition"],diff:"basic",cat:"Everyday",hi:"अनुरोध (Anurodh)",gu:"વિનંતી (Vinantī)"},
  {word:"Appointment",pos:"Noun",meaning:"An arrangement to meet someone at a particular time and place",example:"I have a doctor's appointment at 3 PM tomorrow.",alts:["Please call to schedule an appointment.","She missed her appointment because of traffic."],synonyms:["Meeting","Booking","Engagement"],diff:"basic",cat:"Everyday",hi:"नियुक्ति/मिलने का समय (Niyukti)",gu:"મુલાકાત (Mulākāt)"},
  {word:"Purchase",pos:"Verb/Noun",meaning:"To buy something; something that has been bought",example:"I need to purchase groceries for the week.",alts:["She made a large purchase at the electronics store.","You can purchase tickets online."],synonyms:["Buy","Acquire","Get"],diff:"basic",cat:"Everyday",hi:"खरीदना (Kharidna)",gu:"ખરીદવું (Kharīdvũ)"},
  {word:"Convenient",pos:"Adjective",meaning:"Fitting in well with a person's needs or plans",example:"Is this time convenient for you to have a meeting?",alts:["The store is in a very convenient location near the bus stop.","Online banking is very convenient for paying bills."],synonyms:["Suitable","Handy","Accessible"],diff:"basic",cat:"Everyday",hi:"सुविधाजनक (Suvidhajanak)",gu:"અનુકૂળ (Anukūḷ)"},
  {word:"Apologize",pos:"Verb",meaning:"To express regret for something that one has done wrong",example:"I apologize for being late to the meeting.",alts:["He apologized for the misunderstanding.","She called to apologize for missing the party."],synonyms:["Say sorry","Express regret","Make amends"],diff:"basic",cat:"Everyday",hi:"माफी माँगना (Mafi mangna)",gu:"માફી માગવી (Māfī māgvī)"},
  {word:"Assist",pos:"Verb",meaning:"To help someone",example:"Can someone assist me with carrying these heavy boxes?",alts:["The staff is always ready to assist customers.","She assisted her friend with the homework."],synonyms:["Help","Aid","Support"],diff:"basic",cat:"Everyday",hi:"सहायता करना (Sahayata karna)",gu:"મદદ કરવી (Madad karvī)"},
  {word:"Available",pos:"Adjective",meaning:"Able to be used or obtained; free to do something",example:"Is the manager available for a quick meeting?",alts:["The product is available in all major stores.","I am available on weekends for tutoring."],synonyms:["Accessible","Free","Obtainable"],diff:"basic",cat:"Everyday",hi:"उपलब्ध (Uplabdh)",gu:"ઉપલબ્ધ (Upalabdh)"},
  {word:"Communicate",pos:"Verb",meaning:"To share or exchange information, news, or ideas",example:"It's important to communicate clearly with your team members.",alts:["She communicates well in both English and French.","Email is the easiest way to communicate with the office."],synonyms:["Convey","Express","Share"],diff:"basic",cat:"Everyday",hi:"संवाद करना (Samvad karna)",gu:"વાતચીત કરવી (Vātchīt karvī)"},
  {word:"Confirm",pos:"Verb",meaning:"To establish the truth or correctness of something",example:"Please confirm your attendance for the workshop by Friday.",alts:["I called to confirm my reservation at the restaurant.","Can you confirm that the meeting is at 10 AM?"],synonyms:["Verify","Validate","Affirm"],diff:"basic",cat:"Everyday",hi:"पुष्टि करना (Pushti karna)",gu:"ખાતરી કરવી (Khātrī karvī)"},
  {word:"Deliver",pos:"Verb",meaning:"To bring and hand over something to the proper place or person",example:"The courier will deliver the package to your home address.",alts:["She delivered an excellent presentation to the team.","The pizza should be delivered within 30 minutes."],synonyms:["Bring","Transport","Hand over"],diff:"basic",cat:"Everyday",hi:"पहुँचाना (Pahunchana)",gu:"પહોંચાડવું (Pahõchāḍvũ)"},
  {word:"Describe",pos:"Verb",meaning:"To give an account in words of someone or something",example:"Can you describe what happened during the incident?",alts:["She described the apartment as spacious and well-lit.","Describe your ideal workplace in the interview."],synonyms:["Explain","Portray","Depict"],diff:"basic",cat:"Everyday",hi:"वर्णन करना (Varnan karna)",gu:"વર્ણન કરવું (Varṇan karvũ)"},
  {word:"Ensure",pos:"Verb",meaning:"To make certain that something will occur or be the case",example:"Please ensure that all doors are locked before leaving the office.",alts:["We need to ensure the safety of all participants.","Double-check to ensure your application is complete."],synonyms:["Guarantee","Make sure","Secure"],diff:"basic",cat:"Everyday",hi:"सुनिश्चित करना (Sunishchit karna)",gu:"ખાતરી કરવી (Khātrī karvī)"},
  {word:"Explain",pos:"Verb",meaning:"To make something clear by describing it in more detail",example:"Could you please explain the process for renewing my health card?",alts:["The teacher explained the grammar rules with examples.","He explained why the project was delayed."],synonyms:["Clarify","Describe","Illustrate"],diff:"basic",cat:"Everyday",hi:"समझाना (Samjhana)",gu:"સમજાવવું (Samjāvvũ)"},
  {word:"Familiar",pos:"Adjective",meaning:"Well known from long experience; often encountered",example:"I am not familiar with this area; can you give me directions?",alts:["The song sounds familiar but I can't remember the name.","She became familiar with Canadian customs over time."],synonyms:["Known","Recognized","Acquainted"],diff:"basic",cat:"Everyday",hi:"परिचित (Parichit)",gu:"પરિચિત (Parichit)"},
  {word:"Forward",pos:"Adverb/Verb",meaning:"Toward the front; to send something to a further destination",example:"Please forward this email to all team members.",alts:["We look forward to hearing from you soon.","Step forward when your name is called."],synonyms:["Ahead","Send on","Advance"],diff:"basic",cat:"Everyday",hi:"आगे (Aage)",gu:"આગળ (Āgaḷ)"},
  {word:"Honest",pos:"Adjective",meaning:"Free of deceit; truthful and sincere",example:"Being honest in your interview will make a better impression.",alts:["She gave an honest opinion about the proposal.","Honest communication is key to a good relationship."],synonyms:["Truthful","Sincere","Genuine"],diff:"basic",cat:"Descriptions",hi:"ईमानदार (Imaandar)",gu:"પ્રામાણિક (Prāmāṇik)"},
  {word:"Include",pos:"Verb",meaning:"To contain as part of a whole; to make part of",example:"Does the rent include utilities like water and electricity?",alts:["Please include your phone number on the form.","The tour includes a visit to Niagara Falls."],synonyms:["Contain","Involve","Encompass"],diff:"basic",cat:"Everyday",hi:"शामिल करना (Shamil karna)",gu:"સામેલ કરવું (Sāmel karvũ)"},
  {word:"Indicate",pos:"Verb",meaning:"To point out or show; to suggest something",example:"The sign indicates that the store closes at 9 PM.",alts:["Research indicates that exercise reduces stress.","Please indicate your preferred time slot."],synonyms:["Show","Suggest","Point out"],diff:"basic",cat:"Everyday",hi:"संकेत करना (Sanket karna)",gu:"સૂચવવું (Sūchavvũ)"},
  {word:"Inform",pos:"Verb",meaning:"To give someone facts or information; to tell",example:"Please inform us if there are any changes to the schedule.",alts:["We will inform you about the result by email.","She informed her boss about her plan to resign."],synonyms:["Tell","Notify","Advise"],diff:"basic",cat:"Everyday",hi:"सूचित करना (Soochit karna)",gu:"જાણ કરવી (Jāṇ karvī)"},
  {word:"Maintain",pos:"Verb",meaning:"To keep something in good condition; to continue having",example:"It's important to maintain a positive attitude during your job search.",alts:["The building manager maintains the common areas.","She maintains a healthy work-life balance."],synonyms:["Keep","Preserve","Sustain"],diff:"basic",cat:"Everyday",hi:"बनाए रखना (Banaye rakhna)",gu:"જાળવવું (Jāḷavvũ)"},
  {word:"Mention",pos:"Verb",meaning:"To refer to something briefly; to speak about",example:"Don't forget to mention your volunteer experience in the interview.",alts:["She mentioned that the office is closed on holidays.","I should mention that parking is limited."],synonyms:["Refer to","State","Note"],diff:"basic",cat:"Everyday",hi:"उल्लेख करना (Ullekh karna)",gu:"ઉલ્લેખ કરવો (Ullekh karvo)"},
  {word:"Notice",pos:"Verb/Noun",meaning:"To become aware of; a sign giving information",example:"I noticed that the store has changed its opening hours.",alts:["Did you notice the new restaurant on Main Street?","The landlord gave a 30-day notice before increasing the rent."],synonyms:["Observe","See","Announcement"],diff:"basic",cat:"Everyday",hi:"ध्यान देना (Dhyan dena)",gu:"ધ્યાન આપવું (Dhyān āpvũ)"},
  {word:"Obtain",pos:"Verb",meaning:"To get something, especially by effort or request",example:"You need to obtain a work permit before starting your job in Canada.",alts:["She obtained her driver's license last month.","Information can be obtained from the website."],synonyms:["Get","Acquire","Secure"],diff:"basic",cat:"Everyday",hi:"प्राप्त करना (Prapt karna)",gu:"મેળવવું (Meḷavvũ)"},
  {word:"Occur",pos:"Verb",meaning:"To happen or take place; to come to mind",example:"Accidents can occur when you are not paying attention to the road.",alts:["The meeting will occur every Monday at 9 AM.","It occurred to me that I forgot to lock the door."],synonyms:["Happen","Take place","Arise"],diff:"basic",cat:"Everyday",hi:"होना (Hona)",gu:"થવું (Thavũ)"},
  {word:"Participate",pos:"Verb",meaning:"To take part in an activity or event",example:"Everyone is encouraged to participate in the community cleanup day.",alts:["She participates in the English conversation club every week.","Students must participate in class discussions."],synonyms:["Join","Take part","Engage"],diff:"basic",cat:"Everyday",hi:"भाग लेना (Bhag lena)",gu:"ભાગ લેવો (Bhāg levo)"},
  {word:"Permit",pos:"Verb/Noun",meaning:"To allow; an official document giving authorization",example:"The city does not permit parking on this street after 6 PM.",alts:["You need a building permit before starting renovations.","Visitors are not permitted in this area."],synonyms:["Allow","License","Authorization"],diff:"basic",cat:"Everyday",hi:"अनुमति (Anumati)",gu:"પરવાનગી (Parvānagī)"},
  {word:"Postpone",pos:"Verb",meaning:"To arrange for something to take place at a later time",example:"We need to postpone the meeting until next week due to scheduling conflicts.",alts:["The game was postponed because of rain.","Don't postpone important tasks."],synonyms:["Delay","Defer","Reschedule"],diff:"basic",cat:"Everyday",hi:"स्थगित करना (Sthagit karna)",gu:"મુલતવી રાખવું (Mulatavī rākhvũ)"},
  {word:"Prefer",pos:"Verb",meaning:"To like one thing better than another",example:"I prefer to take the bus rather than drive to work.",alts:["Do you prefer coffee or tea?","Most students prefer working in groups."],synonyms:["Favor","Choose","Like better"],diff:"basic",cat:"Everyday",hi:"पसंद करना (Pasand karna)",gu:"પસંદ કરવું (Pasand karvũ)"},
  {word:"Prepare",pos:"Verb",meaning:"To make ready for use or consideration; to get ready",example:"I need to prepare for my CELPIP test next month.",alts:["She prepared a delicious dinner for the family.","Prepare your documents before going to the immigration office."],synonyms:["Get ready","Arrange","Plan"],diff:"basic",cat:"Everyday",hi:"तैयारी करना (Taiyari karna)",gu:"તૈયારી કરવી (Taiyārī karvī)"},
  {word:"Proceed",pos:"Verb",meaning:"To begin or continue a course of action; to move forward",example:"Once your application is approved, you can proceed to the next step.",alts:["Please proceed to the checkout counter.","We will proceed with the plan as discussed."],synonyms:["Continue","Go on","Advance"],diff:"basic",cat:"Everyday",hi:"आगे बढ़ना (Aage badhna)",gu:"આગળ વધવું (Āgaḷ vadhvũ)"},
  {word:"Provide",pos:"Verb",meaning:"To make available for use; to supply",example:"Please provide your identification when checking in at the hotel.",alts:["The company provides health insurance to all employees.","She provided detailed instructions for the assignment."],synonyms:["Supply","Give","Offer"],diff:"basic",cat:"Everyday",hi:"प्रदान करना (Pradan karna)",gu:"પ્રદાન કરવું (Pradān karvũ)"},
  {word:"Recommend",pos:"Verb",meaning:"To suggest that something is good or suitable for a purpose",example:"I recommend starting your CELPIP preparation at least two months in advance.",alts:["Can you recommend a good restaurant nearby?","The doctor recommended more exercise."],synonyms:["Suggest","Advise","Endorse"],diff:"basic",cat:"Everyday",hi:"सिफारिश करना (Sifarish karna)",gu:"ભલામણ કરવી (Bhalāmaṇ karvī)"},
  {word:"Require",pos:"Verb",meaning:"To need something or make it necessary",example:"This job requires at least two years of experience.",alts:["All applicants are required to submit their documents by Friday.","The recipe requires three eggs and a cup of flour."],synonyms:["Need","Demand","Call for"],diff:"basic",cat:"Everyday",hi:"आवश्यकता होना (Avashyakta hona)",gu:"જરૂર પડવી (Jarūr paḍvī)"},
  {word:"Respond",pos:"Verb",meaning:"To say or do something as a reaction to something",example:"Please respond to the email as soon as possible.",alts:["She responded quickly to the customer's complaint.","How would you respond to this situation?"],synonyms:["Reply","Answer","React"],diff:"basic",cat:"Everyday",hi:"जवाब देना (Jawab dena)",gu:"જવાબ આપવો (Javāb āpvo)"},
  {word:"Schedule",pos:"Noun/Verb",meaning:"A plan of things to be done with the time for each",example:"I need to schedule a meeting with my supervisor this week.",alts:["Check the bus schedule before you leave.","The flight is scheduled to depart at 6 AM."],synonyms:["Timetable","Plan","Arrange"],diff:"basic",cat:"Everyday",hi:"अनुसूची (Anusuchi)",gu:"સમયપત્રક (Samaypatrak)"},
  {word:"Suggest",pos:"Verb",meaning:"To put forward for consideration; to propose",example:"I suggest we meet at the library to study together.",alts:["The advisor suggested applying to multiple universities.","Can you suggest a good book for learning English?"],synonyms:["Propose","Recommend","Advise"],diff:"basic",cat:"Everyday",hi:"सुझाव देना (Sujhav dena)",gu:"સૂચન કરવું (Sūchan karvũ)"},
  {word:"Transfer",pos:"Verb/Noun",meaning:"To move from one place to another",example:"I need to transfer money to my savings account.",alts:["She transferred to a different department.","Take the subway and transfer at the next station."],synonyms:["Move","Shift","Relocate"],diff:"basic",cat:"Everyday",hi:"स्थानांतरण (Sthanantaran)",gu:"ટ્રાન્સફર (Transfer)"},
  {word:"Urgent",pos:"Adjective",meaning:"Requiring immediate action or attention",example:"There is an urgent message from the doctor's office.",alts:["Please mark the email as urgent so it gets read first.","This is not urgent; it can wait until Monday."],synonyms:["Pressing","Critical","Immediate"],diff:"basic",cat:"Everyday",hi:"अत्यावश्यक (Atyavashyak)",gu:"તાકીદનું (Tākīdnũ)"},
  {word:"Verify",pos:"Verb",meaning:"To make sure or demonstrate that something is true or correct",example:"You need to verify your identity before accessing your bank account online.",alts:["Please verify the information on the form before submitting.","The company will verify your references."],synonyms:["Confirm","Check","Validate"],diff:"basic",cat:"Everyday",hi:"सत्यापित करना (Satyapit karna)",gu:"ચકાસવું (Chakāsvũ)"},
  {word:"Volunteer",pos:"Noun/Verb",meaning:"A person who freely offers to take part; to offer to do something",example:"Volunteering at local organizations is a great way to improve your English.",alts:["She volunteered to help organize the community event.","Many volunteers help at the food bank every weekend."],synonyms:["Offer","Step forward","Donate time"],diff:"basic",cat:"Everyday",hi:"स्वयंसेवक (Swayamsevak)",gu:"સ્વયંસેવક (Svayansevak)"},
  {word:"Withdraw",pos:"Verb",meaning:"To remove or take away; to take money from a bank account",example:"I need to withdraw some cash from the ATM.",alts:["He decided to withdraw from the competition.","You can withdraw up to $500 per day."],synonyms:["Remove","Take out","Pull out"],diff:"basic",cat:"Everyday",hi:"निकालना (Nikalna)",gu:"ઉપાડવું (Upāḍvũ)"},
  {word:"Attempt",pos:"Verb/Noun",meaning:"To make an effort to achieve or complete something",example:"She attempted to solve the problem on her own before asking for help.",alts:["It was his first attempt at baking a cake.","Don't be afraid to attempt new things."],synonyms:["Try","Effort","Endeavor"],diff:"basic",cat:"Actions",hi:"प्रयास (Prayas)",gu:"પ્રયાસ (Prayās)"},
  {word:"Consider",pos:"Verb",meaning:"To think carefully about something before making a decision",example:"Please consider all your options before choosing a career path.",alts:["Have you considered moving to a different city?","We will consider your suggestion at the next meeting."],synonyms:["Think about","Ponder","Reflect on"],diff:"basic",cat:"Everyday",hi:"विचार करना (Vichar karna)",gu:"વિચારવું (Vichārvũ)"},
  {word:"Determine",pos:"Verb",meaning:"To find out or establish something precisely; to decide",example:"The test will determine your level of English proficiency.",alts:["We need to determine the cause of the problem.","Your attitude determines your success."],synonyms:["Decide","Find out","Establish"],diff:"basic",cat:"Everyday",hi:"निर्धारित करना (Nirdharit karna)",gu:"નક્કી કરવું (Nakkī karvũ)"},
  {word:"Encourage",pos:"Verb",meaning:"To give support, confidence, or hope to someone",example:"Teachers should encourage students to ask questions freely.",alts:["Her success encourages others to follow their dreams.","We encourage you to apply even if you don't meet all requirements."],synonyms:["Support","Motivate","Inspire"],diff:"basic",cat:"Emotions",hi:"प्रोत्साहित करना (Protsahit karna)",gu:"પ્રોત્સાહિત કરવું (Protsāhit karvũ)"},
  {word:"Essential",pos:"Adjective",meaning:"Absolutely necessary; extremely important",example:"Good English skills are essential for success in Canada.",alts:["Water is essential for survival.","It's essential to arrive on time for your appointment."],synonyms:["Necessary","Vital","Crucial"],diff:"basic",cat:"Descriptions",hi:"आवश्यक (Avashyak)",gu:"આવશ્યક (Āvashyak)"},
  {word:"Expect",pos:"Verb",meaning:"To regard something as likely to happen; to require as due",example:"We expect the results to be available within two weeks.",alts:["What do you expect from this course?","Employers expect punctuality from their employees."],synonyms:["Anticipate","Foresee","Await"],diff:"basic",cat:"Everyday",hi:"उम्मीद करना (Ummeed karna)",gu:"અપેક્ષા રાખવી (Apekshā rākhvī)"},
];

// ===== APP STATE =====
const state = {
  currentTab: 'home',
  dark: localStorage.getItem('dark') === 'true',
  lang: localStorage.getItem('lang') || 'hi',
  vocabWords: [],
  dailyWords: [],
  vocabShown: new Set(JSON.parse(localStorage.getItem('vocabShown') || '[]')),
  dailyShown: new Set(JSON.parse(localStorage.getItem('dailyShown') || '[]')),
  history: JSON.parse(localStorage.getItem('history') || '[]'),
  bookmarks: new Set(JSON.parse(localStorage.getItem('bookmarks') || '[]')),
  learned: new Set(JSON.parse(localStorage.getItem('learned') || '[]')),
  vocabBatch: 0,
  dailyBatch: 0,
  streak: parseInt(localStorage.getItem('streak') || '0'),
  lastStudy: localStorage.getItem('lastStudy') || '',
  totalWords: parseInt(localStorage.getItem('totalWords') || '0'),
  expandedCards: new Set(),
  shownAlts: {},  // wordKey -> count of alts shown
  shownTranslations: new Set(),
  historyExpanded: new Set(),
  historyFilter: 'all',
  historyCat: 'all',
  historySearch: '',
};

// ===== HELPERS =====
function save(key, val) { localStorage.setItem(key, typeof val === 'string' ? val : JSON.stringify(val)); }
function saveState() {
  save('vocabShown', [...state.vocabShown]);
  save('dailyShown', [...state.dailyShown]);
  save('history', state.history);
  save('bookmarks', [...state.bookmarks]);
  save('learned', [...state.learned]);
  save('streak', state.streak);
  save('lastStudy', state.lastStudy);
  save('totalWords', state.totalWords);
  save('lang', state.lang);
  save('dark', state.dark);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function getRandom(pool, shown, count) {
  const available = pool.filter((_, i) => !shown.has(i));
  if (available.length === 0) return { words: shuffle(pool).slice(0, count), reset: true };
  return { words: shuffle(available).slice(0, count), reset: false };
}

function updateStreak() {
  const today = new Date().toDateString();
  if (state.lastStudy === today) return;
  const last = state.lastStudy ? new Date(state.lastStudy) : null;
  const now = new Date();
  if (last) {
    const diff = Math.floor((now - last) / 86400000);
    state.streak = diff <= 1 ? state.streak + 1 : 1;
  } else {
    state.streak = 1;
  }
  state.lastStudy = today;
  saveState();
}

function wordKey(w) { return w.word; }

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

// ===== RENDER FUNCTIONS =====

function renderApp() {
  if (state.dark) document.documentElement.classList.add('dark');
  else document.documentElement.classList.remove('dark');
  renderTabs();
  renderPage();
}

function renderTabs() {
  document.querySelectorAll('#tab-bar button').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === state.currentTab);
  });
}

function renderPage() {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById(`page-${state.currentTab}`);
  if (page) page.classList.add('active');

  switch (state.currentTab) {
    case 'home': renderHome(); break;
    case 'vocab': renderVocab(); break;
    case 'daily': renderDaily(); break;
    case 'history': renderHistory(); break;
    case 'settings': renderSettings(); break;
  }
}

// ===== HOME =====
function renderHome() {
  const tips = [
    "Try to use each new word in a sentence of your own. Writing it down helps memory retention.",
    "Review your bookmarked words daily. Repetition is key to long-term memory.",
    "When you see a word you don't know, try to guess its meaning from context before checking.",
    "Practice using synonyms in your daily conversation to strengthen vocabulary.",
    "Read the examples carefully - they show how words are used in real Canadian contexts.",
    "Translate words to Hindi or Gujarati to understand the concept, then practice in English.",
    "Set a daily goal of learning at least 10 new words consistently."
  ];
  const tipIdx = new Date().getDate() % tips.length;

  document.getElementById('page-home').innerHTML = `
    <div class="hero">
      <h2>Welcome to CELPIP Vocab Builder</h2>
      <p>Build your English vocabulary for the CELPIP General Test</p>
    </div>
    <div class="stat-grid">
      <div class="stat-card"><div class="icon" style="color:var(--orange)">&#128293;</div><div class="value">${state.streak}</div><div class="label">Day Streak</div></div>
      <div class="stat-card"><div class="icon" style="color:var(--blue)">&#128218;</div><div class="value">${state.totalWords}</div><div class="label">Words Learned</div></div>
      <div class="stat-card"><div class="icon" style="color:var(--purple)">&#128278;</div><div class="value">${state.bookmarks.size}</div><div class="label">Bookmarked</div></div>
    </div>
    <div class="section-title">Quick Start</div>
    <div class="card"><div class="quick-action" onclick="switchTab('vocab')">
      <div class="qa-icon" style="background:var(--blue)">&#128214;</div>
      <div class="qa-text"><h4>Learn 10 New Words</h4><p>CELPIP-level vocabulary with examples</p></div>
      <div class="qa-arrow">&#8250;</div>
    </div></div>
    <div class="card"><div class="quick-action" onclick="switchTab('daily')">
      <div class="qa-icon" style="background:var(--green)">&#128216;</div>
      <div class="qa-text"><h4>Daily Basic Words</h4><p>Essential everyday English - 50 at a time</p></div>
      <div class="qa-arrow">&#8250;</div>
    </div></div>
    <div class="card"><div class="quick-action" onclick="switchTab('history')">
      <div class="qa-icon" style="background:var(--orange)">&#128336;</div>
      <div class="qa-text"><h4>Review History</h4><p>${state.history.length} words saved</p></div>
      <div class="qa-arrow">&#8250;</div>
    </div></div>
    <div class="tip-box">
      <div class="tip-header">&#128161; Study Tip</div>
      <div class="tip-text">${tips[tipIdx]}</div>
    </div>`;
}

// ===== WORD CARD HTML =====
function renderWordCard(w, idx, prefix) {
  const key = prefix + '-' + wordKey(w);
  const isOpen = state.expandedCards.has(key);
  const altsShown = state.shownAlts[key] || 0;
  const transShown = state.shownTranslations.has(key);
  const isBookmarked = state.bookmarks.has(w.word);
  const isLearned = state.learned.has(w.word);
  const translation = state.lang === 'hi' ? w.hi : w.gu;

  let altsHtml = '';
  for (let i = 0; i < altsShown && i < w.alts.length; i++) {
    altsHtml += `<div class="alt-example"><div class="alt-lbl">Another Example ${i+1}:</div><div class="alt-txt">"${w.alts[i]}"</div></div>`;
  }
  if (altsShown < w.alts.length) {
    altsHtml += `<button class="more-example-btn" onclick="showMoreExample('${key}',${w.alts.length},'${prefix}')">&#10133; Don't understand? See another example</button>`;
  }

  return `<div class="card">
    <div class="word-header" onclick="toggleCard('${key}','${prefix}')">
      <div class="word-num ${w.diff}">${idx+1}</div>
      <div class="word-title"><h3>${w.word}</h3><span>${w.pos}</span></div>
      <span class="badge badge-${w.diff}">${w.diff.charAt(0).toUpperCase()+w.diff.slice(1)}</span>
      <span class="chevron ${isOpen?'open':''}">&#9660;</span>
    </div>
    <div class="word-body ${isOpen?'open':''}">
      <div class="word-section"><div class="lbl blue">&#128218; MEANING</div><div class="txt">${w.meaning}</div></div>
      <div class="word-section"><div class="lbl green">&#128172; EXAMPLE</div><div class="example">"${w.example}"</div>${altsHtml}</div>
      ${w.synonyms.length ? `<div class="word-section"><div class="lbl purple">&#128256; SYNONYMS</div><div class="synonyms">${w.synonyms.map(s=>`<span class="synonym-tag">${s}</span>`).join('')}</div></div>` : ''}
      <div class="word-section">
        <div class="translation-box">
          <div class="translation-header">
            <span class="lbl teal">&#127760; TRANSLATION</span>
            <div class="lang-toggle">
              <button class="${state.lang==='hi'?'active':''}" onclick="setLang('hi','${prefix}')">Hindi</button>
              <button class="${state.lang==='gu'?'active':''}" onclick="setLang('gu','${prefix}')">Gujarati</button>
            </div>
          </div>
          <div class="translation-reveal" onclick="toggleTranslation('${key}','${prefix}')">
            ${transShown ? `<span class="translation-text">${translation}</span>` : `&#128065; Tap to reveal ${state.lang==='hi'?'Hindi':'Gujarati'} translation`}
          </div>
        </div>
      </div>
      <div class="word-actions">
        <button class="${isBookmarked?'bookmarked':''}" onclick="toggleBookmark('${w.word}','${prefix}')">
          ${isBookmarked?'&#9733; Saved':'&#9734; Save'}
        </button>
        <button class="${isLearned?'learned':''}" onclick="toggleLearned('${w.word}','${prefix}')">
          ${isLearned?'&#9989; Learned':'&#9675; Mark Learned'}
        </button>
        <span class="cat-badge">${w.cat}</span>
      </div>
    </div>
  </div>`;
}

// ===== VOCAB PAGE =====
function renderVocab() {
  const el = document.getElementById('page-vocab');
  if (state.vocabWords.length === 0) {
    const remaining = CELPIP_WORDS.length - state.vocabShown.size;
    el.innerHTML = `<div class="empty-state">
      <div class="icon">&#128214;</div>
      <h2>Ready to Build Your Vocabulary?</h2>
      <p>Generate 10 CELPIP-level words with meanings, examples, and translations in Hindi or Gujarati.</p>
      <p style="font-size:12px;color:var(--text3)">${remaining} words available</p>
      <button class="btn btn-blue" onclick="generateVocab()">&#10024; Generate 10 New Words</button>
    </div>`;
    return;
  }

  const remaining = CELPIP_WORDS.filter((_,i) => !state.vocabShown.has(i)).length;
  el.innerHTML = `
    <div class="batch-info"><span>Batch ${state.vocabBatch} &bull; ${state.vocabWords.length} words</span><span>${remaining} remaining</span></div>
    ${state.vocabWords.map((w,i) => renderWordCard(w,i,'vocab')).join('')}
    <div class="load-more">
      <h3>Want to learn more words?</h3>
      <p>Generate another batch of 10 different words to continue building your vocabulary.</p>
      <button class="btn btn-green" onclick="generateVocab()">&#10133; Yes, Load 10 More Words</button>
    </div>`;
}

function generateVocab() {
  const { words, reset } = getRandom(CELPIP_WORDS, state.vocabShown, 10);
  if (reset) { state.vocabShown.clear(); }
  words.forEach(w => {
    const idx = CELPIP_WORDS.indexOf(w);
    state.vocabShown.add(idx);
  });
  state.vocabWords = words;
  state.vocabBatch++;
  addToHistory(words);
  updateStreak();
  state.totalWords += words.length;
  state.expandedCards.clear();
  state.shownAlts = {};
  state.shownTranslations.clear();
  saveState();
  renderVocab();
  showToast(`${words.length} new vocabulary words loaded!`);
  document.getElementById('content').scrollTop = 0;
}

// ===== DAILY PAGE =====
function renderDaily() {
  const el = document.getElementById('page-daily');
  if (state.dailyWords.length === 0) {
    const remaining = DAILY_WORDS.length - state.dailyShown.size;
    el.innerHTML = `<div class="empty-state">
      <div class="icon">&#128216;</div>
      <h2>Daily Essential Words</h2>
      <p>Learn basic English words essential for everyday communication in Canada. 50 words at a time!</p>
      <div style="text-align:left;font-size:13px;margin:8px 0">
        <div>&#9989; Must-know everyday words</div>
        <div>&#9989; Hindi & Gujarati translations</div>
        <div>&#9989; Real-life usage examples</div>
      </div>
      <p style="font-size:12px;color:var(--text3)">${remaining} words available</p>
      <button class="btn btn-green" onclick="generateDaily()">&#10024; Generate 50 Essential Words</button>
    </div>`;
    return;
  }

  const remaining = DAILY_WORDS.filter((_,i) => !state.dailyShown.has(i)).length;
  // Simple search
  let filtered = state.dailyWords;
  const dsearch = document.getElementById('daily-search-val')?.value || '';
  if (dsearch) {
    const q = dsearch.toLowerCase();
    filtered = filtered.filter(w => w.word.toLowerCase().includes(q) || w.meaning.toLowerCase().includes(q));
  }

  el.innerHTML = `
    <div class="search-box">
      <span>&#128269;</span>
      <input id="daily-search-val" type="text" placeholder="Search words..." value="${dsearch}" oninput="renderDaily()">
      ${dsearch ? `<button class="clear-btn" onclick="document.getElementById('daily-search-val').value='';renderDaily()">&#10005;</button>` : ''}
    </div>
    <div class="batch-info"><span>Batch ${state.dailyBatch} &bull; ${filtered.length} words</span><span>${remaining} remaining</span></div>
    ${filtered.map((w,i) => renderWordCard(w,i,'daily')).join('')}
    <div class="load-more">
      <h3>Ready for more words?</h3>
      <p>Load another 50 essential everyday words to keep building your vocabulary foundation.</p>
      <button class="btn btn-green" onclick="generateDaily()">&#10133; Yes, Load 50 More Words</button>
    </div>`;
}

function generateDaily() {
  const { words, reset } = getRandom(DAILY_WORDS, state.dailyShown, 50);
  if (reset) { state.dailyShown.clear(); }
  words.forEach(w => {
    const idx = DAILY_WORDS.indexOf(w);
    state.dailyShown.add(idx);
  });
  state.dailyWords = words;
  state.dailyBatch++;
  addToHistory(words);
  updateStreak();
  state.totalWords += words.length;
  state.expandedCards.clear();
  state.shownAlts = {};
  state.shownTranslations.clear();
  saveState();
  renderDaily();
  showToast(`${words.length} daily basic words loaded!`);
  document.getElementById('content').scrollTop = 0;
}

// ===== HISTORY =====
function addToHistory(words) {
  const now = new Date().toISOString();
  words.forEach(w => {
    if (!state.history.find(h => h.word === w.word)) {
      state.history.unshift({ ...w, date: now });
    }
  });
  saveState();
}

function renderHistory() {
  const el = document.getElementById('page-history');
  if (state.history.length === 0) {
    el.innerHTML = `<div class="empty-state">
      <div class="icon">&#128336;</div><h2>No History Yet</h2>
      <p>Words you learn will appear here. Start by generating vocabulary or daily basic words!</p>
    </div>`;
    return;
  }

  let words = [...state.history];
  // Filter
  if (state.historyFilter === 'bookmarked') words = words.filter(w => state.bookmarks.has(w.word));
  else if (state.historyFilter === 'vocab') words = words.filter(w => w.diff !== 'basic');
  else if (state.historyFilter === 'basics') words = words.filter(w => w.diff === 'basic');
  // Category
  if (state.historyCat !== 'all') words = words.filter(w => w.cat === state.historyCat);
  // Search
  if (state.historySearch) {
    const q = state.historySearch.toLowerCase();
    words = words.filter(w => w.word.toLowerCase().includes(q) || w.meaning.toLowerCase().includes(q) || w.hi.toLowerCase().includes(q) || w.gu.toLowerCase().includes(q));
  }

  const filters = [
    { id:'all', label:'All', count: state.history.length },
    { id:'bookmarked', label:'Bookmarked', count: state.history.filter(w=>state.bookmarks.has(w.word)).length },
    { id:'vocab', label:'Vocabulary', count: state.history.filter(w=>w.diff!=='basic').length },
    { id:'basics', label:'Basics', count: state.history.filter(w=>w.diff==='basic').length },
  ];

  const cats = ['all',...new Set(state.history.map(w=>w.cat))];

  el.innerHTML = `
    <div class="search-box">
      <span>&#128269;</span>
      <input type="text" placeholder="Search words, meanings..." value="${state.historySearch}" oninput="state.historySearch=this.value;renderHistory()">
      ${state.historySearch ? `<button class="clear-btn" onclick="state.historySearch='';renderHistory()">&#10005;</button>` : ''}
    </div>
    <div class="chip-row">${filters.map(f => `<button class="chip ${state.historyFilter===f.id?'active':''}" onclick="state.historyFilter='${f.id}';renderHistory()">${f.label} (${f.count})</button>`).join('')}</div>
    <div class="chip-row" style="margin-bottom:8px">${cats.map(c => `<button class="chip ${state.historyCat===c?'active':''}" onclick="state.historyCat='${c}';renderHistory()">${c==='all'?'All Categories':c}</button>`).join('')}</div>
    <div class="batch-info"><span>${words.length} words found</span></div>
    ${words.map(w => renderHistoryRow(w)).join('')}`;
}

function renderHistoryRow(w) {
  const key = 'hist-' + w.word;
  const isOpen = state.historyExpanded.has(key);
  const isBookmarked = state.bookmarks.has(w.word);
  const d = w.date ? new Date(w.date).toLocaleDateString('en-CA', {year:'numeric',month:'short',day:'numeric'}) : '';

  return `<div class="card">
    <div class="history-row" onclick="toggleHistoryRow('${key}')">
      <div class="history-dot ${w.diff}"></div>
      <div class="history-info"><h4>${w.word}</h4><p>${w.meaning}</p></div>
      ${isBookmarked ? '<span class="bookmark-icon">&#9733;</span>' : ''}
      <span class="chevron ${isOpen?'open':''}">&#9660;</span>
    </div>
    <div class="history-detail ${isOpen?'open':''}">
      <div class="row"><span class="lbl">Part of Speech:</span><span class="val">${w.pos}</span></div>
      <div class="row"><span class="lbl">Example:</span><span class="val" style="font-style:italic">"${w.example}"</span></div>
      <div class="row"><span class="lbl">Hindi:</span><span class="val" style="color:var(--teal)">${w.hi}</span></div>
      <div class="row"><span class="lbl">Gujarati:</span><span class="val" style="color:var(--teal)">${w.gu}</span></div>
      ${w.synonyms.length ? `<div class="row"><span class="lbl">Synonyms:</span><span class="val" style="color:var(--purple)">${w.synonyms.join(', ')}</span></div>` : ''}
      <div class="date">Learned: ${d}</div>
    </div>
  </div>`;
}

// ===== SETTINGS =====
function renderSettings() {
  const el = document.getElementById('page-settings');
  el.innerHTML = `
    <div class="setting-group">
      <div class="group-title">Translation Preferences</div>
      <div class="card">
        <div class="setting-row">
          <span class="s-icon">&#127760;</span>
          <span class="s-label">Default Language</span>
          <div class="lang-toggle">
            <button class="${state.lang==='hi'?'active':''}" onclick="state.lang='hi';saveState();renderSettings();showToast('Hindi selected')">Hindi</button>
            <button class="${state.lang==='gu'?'active':''}" onclick="state.lang='gu';saveState();renderSettings();showToast('Gujarati selected')">Gujarati</button>
          </div>
        </div>
        <div class="setting-row">
          <span class="s-icon">${state.dark?'&#9790;':'&#9728;'}</span>
          <span class="s-label">Dark Mode</span>
          <div class="lang-toggle">
            <button class="${!state.dark?'active':''}" onclick="state.dark=false;saveState();renderApp()">Light</button>
            <button class="${state.dark?'active':''}" onclick="state.dark=true;saveState();renderApp()">Dark</button>
          </div>
        </div>
      </div>
    </div>
    <div class="setting-group">
      <div class="group-title">Statistics</div>
      <div class="card">
        <div class="setting-row"><span class="s-icon" style="color:var(--orange)">&#128293;</span><span class="s-label">Current Streak</span><span class="s-value" style="color:var(--orange)">${state.streak} days</span></div>
        <div class="setting-row"><span class="s-icon" style="color:var(--blue)">&#128218;</span><span class="s-label">Total Words Learned</span><span class="s-value" style="color:var(--blue)">${state.totalWords}</span></div>
        <div class="setting-row"><span class="s-icon" style="color:var(--yellow)">&#9733;</span><span class="s-label">Bookmarked Words</span><span class="s-value" style="color:var(--yellow)">${state.bookmarks.size}</span></div>
        <div class="setting-row"><span class="s-icon" style="color:var(--text3)">&#128336;</span><span class="s-label">History Words</span><span class="s-value">${state.history.length}</span></div>
      </div>
    </div>
    <div class="setting-group">
      <div class="group-title">About CELPIP</div>
      <div class="card">
        <div class="info-block"><h4>What is CELPIP?</h4><p>Canadian English Language Proficiency Index Program - a general English language test for immigration and citizenship in Canada.</p></div>
        <div class="info-block"><h4>Test Sections</h4><p>Listening, Reading, Writing, and Speaking</p></div>
        <div class="info-block"><h4>Score Range</h4><p>CELPIP scores range from M (incomplete) to 12 (fluency)</p></div>
        <div class="info-block"><h4>Tip</h4><p>A strong vocabulary helps in all four sections. Aim to learn at least 10-20 new words daily.</p></div>
      </div>
    </div>
    <div class="setting-group">
      <div class="group-title">App Info</div>
      <div class="card">
        <div class="setting-row"><span class="s-label">Version</span><span class="s-value">1.0.0</span></div>
        <div class="setting-row"><span class="s-label">Built for</span><span class="s-value">CELPIP General Test Prep</span></div>
      </div>
    </div>
    <div class="setting-group">
      <div class="card">
        <button class="reset-btn" onclick="showResetModal()">&#128465; Reset All Progress</button>
      </div>
    </div>`;
}

// ===== EVENT HANDLERS =====
function switchTab(tab) {
  state.currentTab = tab;
  renderTabs();
  renderPage();
  document.getElementById('content').scrollTop = 0;
}

function toggleCard(key) {
  if (state.expandedCards.has(key)) state.expandedCards.delete(key);
  else state.expandedCards.add(key);
  renderPage();
}

function showMoreExample(key, max, prefix) {
  state.shownAlts[key] = (state.shownAlts[key] || 0) + 1;
  if (state.shownAlts[key] > max) state.shownAlts[key] = max;
  renderPage();
}

function toggleTranslation(key) {
  if (state.shownTranslations.has(key)) state.shownTranslations.delete(key);
  else state.shownTranslations.add(key);
  renderPage();
}

function setLang(lang) {
  state.lang = lang;
  saveState();
  renderPage();
}

function toggleBookmark(word) {
  if (state.bookmarks.has(word)) { state.bookmarks.delete(word); showToast('Bookmark removed'); }
  else { state.bookmarks.add(word); showToast('Word bookmarked!'); }
  saveState();
  renderPage();
}

function toggleLearned(word) {
  if (state.learned.has(word)) state.learned.delete(word);
  else { state.learned.add(word); showToast('Marked as learned!'); }
  saveState();
  renderPage();
}

function toggleHistoryRow(key) {
  if (state.historyExpanded.has(key)) state.historyExpanded.delete(key);
  else state.historyExpanded.add(key);
  renderHistory();
}

function showResetModal() {
  document.getElementById('reset-modal').classList.add('show');
}

function hideResetModal() {
  document.getElementById('reset-modal').classList.remove('show');
}

function confirmReset() {
  localStorage.clear();
  state.vocabWords = [];
  state.dailyWords = [];
  state.vocabShown.clear();
  state.dailyShown.clear();
  state.history = [];
  state.bookmarks.clear();
  state.learned.clear();
  state.vocabBatch = 0;
  state.dailyBatch = 0;
  state.streak = 0;
  state.lastStudy = '';
  state.totalWords = 0;
  state.expandedCards.clear();
  state.shownAlts = {};
  state.shownTranslations.clear();
  state.historyExpanded.clear();
  hideResetModal();
  switchTab('home');
  showToast('All progress has been reset');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // Register service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js');
  }

  // Tab bar events
  document.querySelectorAll('#tab-bar button').forEach(b => {
    b.addEventListener('click', () => switchTab(b.dataset.tab));
  });

  renderApp();
});
