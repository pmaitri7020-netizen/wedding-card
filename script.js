/* =====================================================================
   ROYAL GUJARATI WEDDING INVITATION — INTERACTIVE EXPERIENCE
   Mihir weds Jaimini • 14–17 February 2027 • Palanpur, Gujarat
   ===================================================================== */

(function () {
  'use strict';

  const HOST_PHONE = '919979565101';
  const WEDDING_TARGET = new Date('2027-02-16T17:30:00+05:30').getTime();

  /* -------------------------------------------------------------------
     1. BILINGUAL DICTIONARY (ENGLISH ↔ ગુજરાતી)
     ------------------------------------------------------------------- */
  const I18N = {
    en: {
      shubh: 'SHUBH',
      labh: 'LABH',
      inv_ganesh: '|| Shree Ganeshay Namah ||',
      inv_umiya: '|| Shree Umiya Matay Namah ||',
      gate_kicker: 'The Royal Wedding Patrika of',
      gate_hint: 'Tap the golden royal seal to enter the celebration',
      nav_invite: 'Invitation',
      nav_scratch: 'Muhurat',
      nav_events: 'Events',
      nav_fun: 'Fun Zone',
      nav_venues: 'Venues',
      nav_rsvp: 'RSVP',
      hero_kicker: 'A Royal Gujarati Celebration of Love',
      weds: 'weds',
      hero_date: '14 – 17 February 2027',
      hero_city: 'Palanpur, Gujarat',
      hero_samvat: 'Vikram Samvat 2083 • Maha Sud 8 to 11',
      btn_save_cal: 'Save the Date',
      btn_share: 'Share on WhatsApp',
      scroll_down: 'Scroll to explore',
      fam_eyebrow: 'Shubh Vivah Nimantran',
      fam_title: 'With Divine Blessings',
      shloka: '“Two souls, one timeless rhythm — blessed by Lord Ganesh and Maa Umiya, united with the love of two cherished families.”',
      host_badge: 'Warmly Hosting',
      groom_parents_lead: 'With immense joy & gratitude,',
      groom_parents: 'Mr. Anilbhai Karshanbhai Rod (Patel)<br />&amp; Mrs. Shantaben',
      invite_body: 'cordially invite you &amp; your family to bless and celebrate the auspicious wedding of their beloved son',
      together: 'Two Hearts • One Bond',
      bride_badge: 'With Love',
      bride_parents_lead: 'Beloved daughter of',
      bride_parents: 'Mr. Kantilal<br />&amp; Mrs. Manjulaben',
      bride_note: 'bringing grace, laughter, and endless warmth as our families unite forever in joy and tradition',
      couple_tagline: '“From dreams to a lifelong dance — welcome to our grand Palanpur celebration!”',
      cd_eyebrow: 'The Grand Countdown',
      cd_title: 'Counting Down to Hast Melap',
      cd_sub: 'Every heartbeat brings the Baraat closer to the dance floor!',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      scratch_pill: '✨ Interactive Surprise',
      scratch_title: 'Scratch the Royal Gold Foil to Reveal the Shubh Muhurat!',
      scratch_tip: 'Use your finger or mouse to gently rub the shining gold card below',
      rev_kicker: 'Shubh Hast Melap Muhurat',
      rev_day: 'Tuesday',
      rev_month: 'FEB 2027',
      rev_time: '5:30 PM – 7:30 PM',
      rev_samvat: 'Samvat 2083 • Maha Sud-10',
      rev_venue: '31 Gam Kadva Patidar Samaj Vadi, Palanpur',
      btn_reveal: 'Tap to Reveal Instantly',
      btn_scratch_again: 'Reset Foil',
      ev_eyebrow: 'Four Days of Royal Festivities',
      ev_title: 'Mangalik Prasango',
      ev_sub: 'Mark every sacred ritual, sangeet beat, garba twirl, and royal feast on your calendar',
      d1_day: 'Day 1 • Sunday',
      d1_date: '14 Feb 2027',
      d1_samvat: 'Samvat 2083 • Maha Sud-8',
      d1_title: 'Ganesh Sthapna &amp; Lagn Vadhavvanu',
      d1_ev1: 'Ganesh Sthapna',
      d1_t1: '6:00 PM',
      d1_ev2: 'Lagn Vadhavvanu Muhurt',
      d1_t2: '6:00 PM – 7:00 PM',
      d1_dress: 'Vibe: Auspicious Yellow, Gold &amp; Traditional',
      d2_ribbon: 'Sangeet &amp; Dandiya Night',
      d2_day: 'Day 2 • Monday',
      d2_date: '15 Feb 2027',
      d2_samvat: 'Samvat 2083 • Maha Sud-9',
      d2_title: 'Sangeet &amp; Dandiya Raas',
      d2_ev1: 'Sangeet Beats, Dance Performances &amp; Sparkling Dandiya Raas!',
      d2_t1: '6:00 PM Onwards',
      d2_dress: 'Vibe: Chaniya Choli, Kediyu, Glam Ethnic &amp; Your Best Dance Moves!',
      d3_ribbon: 'The Royal Wedding Day',
      d3_day: 'Day 3 • Tuesday',
      d3_date: '16 Feb 2027',
      d3_samvat: 'Samvat 2083 • Maha Sud-10',
      d3_title: 'Jaan Prasthan &amp; Hast Melap',
      d3_ev1: 'Jaan Prasthan (Royal Baraat)',
      d3_t1: '2:00 PM',
      d3_ev2: 'Hast Melap (Wedding Muhurat)',
      d3_t2: '5:30 PM – 7:30 PM',
      d3_dress: 'Vibe: Royal Maroon, Ivory, Gold &amp; Heritage Silks',
      d4_day: 'Day 4 • Wednesday',
      d4_date: '17 Feb 2027',
      d4_samvat: 'Samvat 2083 • Maha Sud-11',
      d4_title: 'Bhojan Samarambh',
      d4_ev1: 'Grand Royal Wedding Feast &amp; Blessings',
      d4_t1: '6:00 PM Onwards (Until Your Arrival)',
      d4_dress: 'Vibe: Come Hungry, Leave Happy &amp; Blessed!',
      venue_home_short: 'At Our Residence • Ramjinagar Bhag-1, Juna Laxmipura, Palanpur',
      venue_main_full: 'Shree 31 Gam Kadva Patidar Samaj Vadi, Behind Sadhimata Mandir, Gathaman Road, Palanpur',
      add_cal: 'Add to Calendar',
      fun_eyebrow: 'Because Weddings Should Be Joyful!',
      fun_title: 'The Royal Fun Zone',
      fun_sub: 'Pick your squad, spin your Baraat destiny, and light a sacred diya for Mihir &amp; Jaimini',
      g1_badge: 'Squad Showdown',
      g1_title: 'Pick Your Wedding Squad!',
      g1_desc: 'Who brings more energy to the dance floor — Team Baraat or Team Swagat?',
      team_mihir: 'Team Mihir',
      team_mihir_sub: 'Baraat Legends',
      team_jaimini: 'Team Jaimini',
      team_jaimini_sub: 'Swagat Queens',
      squad_default: 'Tap a side to cast your royal cheer!',
      excited_label: 'Most excited for:',
      chip_dandiya: '🎶 Sangeet &amp; Dandiya',
      chip_baraat: '🥁 Jaan Dance',
      chip_feast: '🍽️ Royal Feast',
      chip_couple: '💑 Couple Selfies',
      g2_badge: 'Wedding Fortune',
      g2_title: 'Spin Your Wedding Destiny!',
      g2_desc: 'Discover your official role at Mihir &amp; Jaimini’s wedding celebrations',
      spin_go: 'SPIN',
      fortune_default: 'Tap SPIN to reveal your hilarious royal title!',
      g3_badge: 'Sacred Blessings',
      g3_title: 'Light a Diya to Bless Mihir &amp; Jaimini',
      g3_desc: 'Tap each brass diya below to illuminate their new journey with warmth and prosperity',
      dw_1: 'Love',
      dw_2: 'Joy',
      dw_3: 'Health',
      dw_4: 'Laughter',
      dw_5: 'Prosperity',
      dw_6: 'Harmony',
      dw_7: 'Forever',
      ven_eyebrow: 'Where to Celebrate',
      ven_title: 'Royal Venues &amp; Directions',
      ven1_type: 'Sangeet &amp; Dandiya • Wedding • Bhojan Samarambh',
      ven1_name: 'Shree 31 Gam Kadva Patidar Samaj Vadi',
      ven1_addr: 'Behind Sadhimata Mandir, Gathaman Road,<br />Palanpur, Dist. Banaskantha, Gujarat',
      ven1_note: '15 Feb (Sangeet &amp; Dandiya) • 16 Feb (Hast Melap) • 17 Feb (Feast)',
      ven2_type: 'Shubh Sthal • Groom’s Residence',
      ven2_name: 'Shree Anilbhai Karshanbhai Rod (Patel)',
      ven2_addr: 'Ramjinagar Bhag-1, Juna Laxmipura,<br />Palanpur, Dist. Banaskantha, Gujarat',
      ven2_note: '14 Feb (Ganesh Sthapna) • 16 Feb (Jaan Prasthan at 2 PM)',
      phone_display: '+91 99795 65101',
      btn_maps: 'Open in Google Maps',
      btn_copy: 'Copy',
      btn_call: 'Call Family',
      rsvp_eyebrow: 'Your Presence Is Our Greatest Gift',
      rsvp_title: 'RSVP &amp; Royal Guestbook',
      rsvp_sub: 'Drop a blessing on the wall &amp; send your RSVP directly to our family on WhatsApp',
      lbl_name: 'Your Name / Family Name',
      lbl_guests: 'Number of Guests',
      lbl_squad: 'Cheer Squad',
      lbl_events: 'Which events are you joining?',
      chk_1: 'Ganesh Sthapna',
      chk_2: 'Sangeet &amp; Dandiya',
      chk_3: 'Wedding',
      chk_4: 'Bhojan Feast',
      lbl_wish: 'Warm Blessing / Fun Advice for the Couple',
      btn_post_rsvp: 'Post Blessing &amp; Prepare WhatsApp RSVP',
      wa_ready: 'Blessing added to the wall! Send it to Mihir’s family directly on WhatsApp:',
      btn_send_wa: 'Send RSVP on WhatsApp (+91 99795 65101)',
      wall_title: 'Royal Blessings Wall',
      footer_date: '16 February 2027 • Palanpur, Gujarat',
      footer_note: 'With heartfelt compliments &amp; eager anticipation,<br /><strong>Rod (Patel) Family &amp; Relatives</strong><br />Shree Anilbhai Karshanbhai Rod (Patel) &amp; Mrs. Shantaben • +91 99795 65101',
      btn_replay: 'Replay Palace Doors',
      btn_top: 'Back to Top',
    },
    gu: {
      shubh: 'શુભ',
      labh: 'લાભ',
      inv_ganesh: '।। શ્રી ગણેશાય નમઃ ।।',
      inv_umiya: '।। શ્રી ઉમિયા માતાય નમઃ ।।',
      gate_kicker: 'શાહી લગ્ન પત્રિકા',
      gate_hint: 'આમંત્રણ ખોલવા માટે સોનેરી શાહી મહોર પર ટૅપ કરો',
      nav_invite: 'આમંત્રણ',
      nav_scratch: 'મુહૂર્ત',
      nav_events: 'પ્રસંગો',
      nav_fun: 'મસ્તી ઝોન',
      nav_venues: 'સ્થળ',
      nav_rsvp: 'શુભેચ્છા',
      hero_kicker: 'પ્રેમ અને પરંપરાનો શાહી ઉત્સવ',
      weds: 'સંગ',
      hero_date: '૧૪ – ૧૭ ફેબ્રુઆરી ૨૦૨૭',
      hero_city: 'પાલનપુર, ગુજરાત',
      hero_samvat: 'સંવત ૨૦૮૩ • મહા સુદ-૮ થી ૧૧',
      btn_save_cal: 'તારીખ સાચવો',
      btn_share: 'WhatsApp પર શેર કરો',
      scroll_down: 'નીચે સ્ક્રોલ કરો',
      fam_eyebrow: 'શુભ વિવાહ નિમંત્રણ',
      fam_title: 'પરમ કૃપા અને આશીર્વાદ સહ',
      shloka: '“શ્રી ગણેશજી અને શ્રી ઉમિયા માતાજીની અસીમ કૃપાથી, બે સ્નેહી પરિવારોના મિલનનો આ મંગલ અવસર આપ સૌના આશીર્વાદથી વધુ શોભશે.”',
      host_badge: 'સ્નેહી નિમંત્રક',
      groom_parents_lead: 'સહર્ષ ખુશાલી સાથે,',
      groom_parents: 'શ્રી અનિલભાઈ કરશનભાઈ રોડ (પટેલ)<br />અને શ્રીમતી શાંતાબેન',
      invite_body: 'આપને તથા આપના પરિવારને અમારા સુપુત્રના શુભ લગ્ન પ્રસંગે પધારી આશીર્વાદ આપવા ભાવભર્યું આમંત્રણ પાઠવીએ છીએ',
      together: 'બે હૃદય • એક બંધન',
      bride_badge: 'સ્નેહ સંગે',
      bride_parents_lead: 'સુપુત્રી',
      bride_parents: 'શ્રી કાંતિલાલ<br />અને શ્રીમતી મંજુલાબેન',
      bride_note: 'પરંપરા, સ્નેહ અને અખૂટ ખુશીઓ સાથે બંને પરિવારોના મંગલ મિલનનો આ પાવન અવસર',
      couple_tagline: '“સપનાઓથી સાત ફેરાની સફર — પાલનપુરના આ શાહી ઉત્સવમાં આપનું હાર્દિક સ્વાગત છે!”',
      cd_eyebrow: 'મંગલ ઘડીની પ્રતીક્ષા',
      cd_title: 'હસ્ત મેળાપનું કાઉન્ટડાઉન',
      cd_sub: 'દરેક પળ આપણને જાન અને ઢોલના તાલની નજીક લાવે છે!',
      cd_days: 'દિવસ',
      cd_hours: 'કલાક',
      cd_mins: 'મિનિટ',
      cd_secs: 'સેકન્ડ',
      scratch_pill: '✨ ખાસ સરપ્રાઈઝ',
      scratch_title: 'શુભ મુહૂર્ત જોવા માટે સોનેરી ફોઈલ સ્ક્રૅચ કરો!',
      scratch_tip: 'આંગળી અથવા માઉસથી નીચેના સોનેરી કાર્ડને હળવેથી ઘસો',
      rev_kicker: 'શુભ હસ્ત મેળાપ મુહૂર્ત',
      rev_day: 'મંગળવાર',
      rev_month: 'ફેબ્રુઆરી ૨૦૨૭',
      rev_time: 'સાંજે ૫-૩૦ થી ૭-૩૦ કલાકે',
      rev_samvat: 'સંવત ૨૦૮૩ • મહા સુદ-૧૦',
      rev_venue: '૩૧ ગામ કડવા પાટીદાર સમાજ વાડી, પાલનપુર',
      btn_reveal: 'સીધું જ ખોલો',
      btn_scratch_again: 'ફરીથી સ્ક્રૅચ કરો',
      ev_eyebrow: 'ચાર દિવસનો શાહી ઉત્સવ',
      ev_title: 'માંગલિક પ્રસંગો',
      ev_sub: 'દરેક માંગલિક વિધિ, સંગીત, દાંડીયા રાસ અને ભોજન સમારંભનો સમય નોંધી લેશો',
      d1_day: 'દિવસ ૧ • રવિવાર',
      d1_date: 'તા. ૧૪-૨-૨૦૨૭',
      d1_samvat: 'સંવત ૨૦૮૩ • મહા સુદ-૮',
      d1_title: 'ગણેશ સ્થાપના અને લગ્ન વધાવવાનું મુહૂર્ત',
      d1_ev1: '।। ગણેશ સ્થાપના ।।',
      d1_t1: 'સાંજે ૬-૦૦ કલાકે',
      d1_ev2: '।। લગ્ન વધાવવાનું મુહૂર્ત ।।',
      d1_t2: 'સાંજે ૬-૦૦ થી ૭-૦૦ કલાકે',
      d1_dress: 'થીમ: શુભ પીળો, સોનેરી અને પરંપરાગત પહેરવેશ',
      d2_ribbon: 'સંગીત અને દાંડીયાની રાત',
      d2_day: 'દિવસ ૨ • સોમવાર',
      d2_date: 'તા. ૧૫-૨-૨૦૨૭',
      d2_samvat: 'સંવત ૨૦૮૩ • મહા સુદ-૯',
      d2_title: '।। સંગીત અને દાંડીયા રાસ ।।',
      d2_ev1: 'સંગીત સંધ્યા, ડાન્સ પરફોર્મન્સ અને ઝગમગતા દાંડીયા રાસની મહેફિલ!',
      d2_t1: 'સાંજે ૬-૦૦ કલાકે',
      d2_dress: 'થીમ: ચણિયા ચોળી, કેડિયું અને તમારો બેસ્ટ સંગીત-ગરબા અંદાજ!',
      d3_ribbon: 'શાહી લગ્ન દિવસ',
      d3_day: 'દિવસ ૩ • મંગળવાર',
      d3_date: 'તા. ૧૬-૨-૨૦૨૭',
      d3_samvat: 'સંવત ૨૦૮૩ • મહા સુદ-૧૦',
      d3_title: 'જાન પ્રસ્થાન અને હસ્ત મેળાપ',
      d3_ev1: '।। જાન પ્રસ્થાન ।।',
      d3_t1: 'બપોરે ૨-૦૦ કલાકે',
      d3_ev2: '।। હસ્ત મેળાપ ।।',
      d3_t2: 'સાંજે ૫-૩૦ થી ૭-૩૦ કલાકે',
      d3_dress: 'થીમ: શાહી મરૂન, ક્રીમ, સોનેરી અને ટ્રેડિશનલ સિલ્ક',
      d4_day: 'દિવસ ૪ • બુધવાર',
      d4_date: 'તા. ૧૭-૨-૨૦૨૭',
      d4_samvat: 'સંવત ૨૦૮૩ • મહા સુદ-૧૧',
      d4_title: '।। ભોજન સમારંભ ।।',
      d4_ev1: 'સ્વાદિષ્ટ શાહી ભોજન અને સ્નેહ મિલન',
      d4_t1: 'સાંજે ૬-૦૦ કલાક થી આપના આગમન સુધી',
      d4_dress: 'થીમ: ભરપેટ પ્રેમ અને મીઠાઈની મહેફિલ!',
      venue_home_short: 'અમારા નિવાસસ્થાને • રામજીનગર ભાગ-૧, જુના લક્ષ્મીપુરા, પાલનપુર',
      venue_main_full: 'શ્રી ૩૧ ગામ કડવા પાટીદાર સમાજ વાડી, સધીમાતા મંદિર પાછળ, ગઠામણ રોડ, પાલનપુર, જી. બ.કાં.',
      add_cal: 'કેલેન્ડરમાં ઉમેરો',
      fun_eyebrow: 'લગ્ન એટલે ખુશીઓ અને મસ્તી!',
      fun_title: 'શાહી મસ્તી ઝોન',
      fun_sub: 'તમારી ટીમ પસંદ કરો, લગ્નનું ભવિષ્ય ફેરવો અને મિહિર-જૈમિની માટે દીવો પ્રગટાવો',
      g1_badge: 'ટીમ મુકાબલો',
      g1_title: 'તમારી ફેવરિટ ટીમ પસંદ કરો!',
      g1_desc: 'ડાન્સ ફ્લોર પર કોનો વટ વધારે — જાનૈયા કે માંડવિયા?',
      team_mihir: 'ટીમ મિહિર',
      team_mihir_sub: 'જાનના રાજા',
      team_jaimini: 'ટીમ જૈમિની',
      team_jaimini_sub: 'સ્વાગતની રાણીઓ',
      squad_default: 'વોટ આપવા માટે તમારી ટીમ પર ટૅપ કરો!',
      excited_label: 'સૌથી વધુ ઉત્સાહ શેનો છે?',
      chip_dandiya: '🎶 સંગીત અને દાંડીયા',
      chip_baraat: '🥁 જાન ડાન્સ',
      chip_feast: '🍽️ ભોજન સમારંભ',
      chip_couple: '💑 કપલ સેલ્ફી',
      g2_badge: 'લગ્નનું ભવિષ્ય',
      g2_title: 'તમારું લગ્ન ટાઇટલ જાણો!',
      g2_desc: 'મિહિર અને જૈમિનીના લગ્નમાં તમારી ખાસ ભૂમિકા કઈ હશે?',
      spin_go: 'ફેરવો',
      fortune_default: 'તમારું મજેદાર શાહી ટાઇટલ જાણવા માટે સ્પિન બટન દબાવો!',
      g3_badge: 'પાવન આશીર્વાદ',
      g3_title: 'મિહિર અને જૈમિની માટે શુભ દીવો પ્રગટાવો',
      g3_desc: 'તેમના નવજીવનને પ્રેમ અને સમૃદ્ધિથી ઉજાગર કરવા દરેક દીવા પર ટૅપ કરો',
      dw_1: 'પ્રેમ',
      dw_2: 'ખુશી',
      dw_3: 'તંદુરસ્તી',
      dw_4: 'હાસ્ય',
      dw_5: 'સમૃદ્ધિ',
      dw_6: 'સંપ',
      dw_7: 'સાથ',
      ven_eyebrow: 'ઉત્સવના સ્થળો',
      ven_title: 'શુભ સ્થળ અને દિશા',
      ven1_type: 'સંગીત અને દાંડીયા • લગ્ન • ભોજન સમારંભ',
      ven1_name: 'શ્રી ૩૧ ગામ કડવા પાટીદાર સમાજ વાડી',
      ven1_addr: 'સધીમાતા મંદિર પાછળ, ગઠામણ રોડ,<br />પાલનપુર, જી. બનાસકાંઠા, ગુજરાત',
      ven1_note: '૧૫ ફેબ્રુ (સંગીત અને દાંડીયા) • ૧૬ ફેબ્રુ (હસ્ત મેળાપ) • ૧૭ ફેબ્રુ (ભોજન)',
      ven2_type: 'શુભ સ્થળ • નિવાસસ્થાન',
      ven2_name: 'શ્રી અનિલભાઈ કરશનભાઈ રોડ (પટેલ)',
      ven2_addr: 'રામજીનગર ભાગ-૧, જુના લક્ષ્મીપુરા,<br />પાલનપુર, જી. બનાસકાંઠા, ગુજરાત',
      ven2_note: '૧૪ ફેબ્રુ (ગણેશ સ્થાપના) • ૧૬ ફેબ્રુ (જાન પ્રસ્થાન બપોરે ૨ વાગ્યે)',
      phone_display: 'મો. ૯૯૭૯૫ ૬૫૧૦૧',
      btn_maps: 'Google Maps માં જુઓ',
      btn_copy: 'કૉપિ કરો',
      btn_call: 'કૉલ કરો',
      rsvp_eyebrow: 'આપનું આગમન એ જ અમારા માટે અમૂલ્ય ભેટ',
      rsvp_title: 'શુભેચ્છા સંદેશ અને RSVP',
      rsvp_sub: 'નીચે તમારો આશીર્વાદ લખો અને WhatsApp દ્વારા અમારા પરિવારને જાણ કરો',
      lbl_name: 'આપનું નામ / પરિવારનું નામ',
      lbl_guests: 'મહેમાનોની સંખ્યા',
      lbl_squad: 'તમારી ટીમ',
      lbl_events: 'આપ કયા પ્રસંગોમાં પધારશો?',
      chk_1: 'ગણેશ સ્થાપના',
      chk_2: 'સંગીત અને દાંડીયા',
      chk_3: 'હસ્ત મેળાપ',
      chk_4: 'ભોજન સમારંભ',
      lbl_wish: 'નવદંપતી માટે શુભેચ્છા સંદેશ',
      btn_post_rsvp: 'શુભેચ્છા ઉમેરો અને WhatsApp RSVP બનાવો',
      wa_ready: 'તમારી શુભેચ્છા દીવાલ પર ઉમેરાઈ ગઈ! હવે WhatsApp પર મોકલો:',
      btn_send_wa: 'WhatsApp પર RSVP મોકલો (99795 65101)',
      wall_title: 'શાહી શુભેચ્છા દીવાલ',
      footer_date: '૧૬ ફેબ્રુઆરી ૨૦૨૭ • પાલનપુર, ગુજરાત',
      footer_note: 'સ્નેહાધીન,<br /><strong>શ્રી અનિલભાઈ કરશનભાઈ રોડ (પટેલ) અને સમસ્ત પરિવાર</strong><br />રામજીનગર ભાગ-૧, જુના લક્ષ્મીપુરા, પાલનપુર • મો. ૯૯૭૯૫ ૬૫૧૦૧',
      btn_replay: 'શાહી દરવાજા ફરી ખોલો',
      btn_top: 'ઉપર જાઓ',
    }
  };

  let currentLang = localStorage.getItem('mj_lang') || 'en';

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('mj_lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang === 'gu' ? 'gu' : 'en';

    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    const langLabel = document.getElementById('langLabel');
    if (langLabel) langLabel.textContent = lang === 'en' ? 'ગુજરાતી' : 'English';

    drawFortuneWheel();
    updateDiyaStatus();
    renderSquadMeter();
    if (window.__scratchReady && !foilRevealed) {
      initScratchFoil();
    }
  }

  document.getElementById('langToggle').addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'gu' : 'en');
    showToast(currentLang === 'gu' ? 'ગુજરાતી ભાષા શરૂ થઈ!' : 'Switched to English!');
  });

  /* -------------------------------------------------------------------
     2. TOAST NOTIFICATION
     ------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2900);
  }

  /* -------------------------------------------------------------------
     3. GENTLE INDIAN PENTATONIC (RAAG YAMAN-INSPIRED) WEB AUDIO CHIME
     100% self-contained — zero external MP3 failures!
     ------------------------------------------------------------------- */
  let audioCtx = null;
  let musicInterval = null;
  let musicPlaying = false;

  const RAAG_NOTES = [261.63, 293.66, 329.63, 369.99, 392.00, 440.00, 493.88, 523.25, 587.33];
  const MELODY_SEQ = [0, 2, 4, 5, 4, 2, 1, 0, 4, 5, 7, 6, 4, 2, 4, 0];
  let noteStep = 0;

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playSoftChime(freq, duration = 1.9, gainPeak = 0.055) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    harm.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    harm.frequency.setValueAtTime(freq * 2, now);

    const hGain = ctx.createGain();
    hGain.gain.setValueAtTime(0.2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    harm.connect(hGain);
    hGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harm.start(now);
    osc.stop(now + duration + 0.05);
    harm.stop(now + duration + 0.05);
  }

  function playCelebrationFanfare() {
    [261.63, 329.63, 392.00, 523.25].forEach((f, idx) => {
      setTimeout(() => playSoftChime(f, 2.2, 0.075), idx * 140);
    });
  }

  function startMusic() {
    if (musicPlaying) return;
    ensureAudio();
    musicPlaying = true;
    const btn = document.getElementById('musicToggle');
    const icon = document.getElementById('musicIcon');
    btn.classList.add('playing');
    btn.setAttribute('aria-pressed', 'true');
    icon.textContent = '♪';

    playSoftChime(RAAG_NOTES[MELODY_SEQ[noteStep % MELODY_SEQ.length]], 2.1, 0.045);
    noteStep++;
    musicInterval = setInterval(() => {
      const idx = MELODY_SEQ[noteStep % MELODY_SEQ.length];
      playSoftChime(RAAG_NOTES[idx], 2.1, 0.042);
      if (noteStep % 4 === 0) playSoftChime(130.81, 3.6, 0.028); // soft tanpura Sa drone
      noteStep++;
    }, 1150);
  }

  function stopMusic() {
    musicPlaying = false;
    clearInterval(musicInterval);
    const btn = document.getElementById('musicToggle');
    const icon = document.getElementById('musicIcon');
    btn.classList.remove('playing');
    btn.setAttribute('aria-pressed', 'false');
    icon.textContent = '♫';
  }

  document.getElementById('musicToggle').addEventListener('click', () => {
    if (musicPlaying) {
      stopMusic();
      showToast(currentLang === 'gu' ? 'સંગીત બંધ કર્યું' : 'Music paused');
    } else {
      startMusic();
      showToast(currentLang === 'gu' ? 'શાહી રાગ શરૂ થયો ♪' : 'Playing royal chime melody ♪');
    }
  });

  /* -------------------------------------------------------------------
     4. FALLING MARIGOLD PETALS & GOLD CONFETTI CANVAS
     ------------------------------------------------------------------- */
  const pCanvas = document.getElementById('petalsCanvas');
  const pCtx = pCanvas.getContext('2d');
  let particles = [];

  function resizePetals() {
    pCanvas.width = window.innerWidth;
    pCanvas.height = window.innerHeight;
  }
  resizePetals();
  window.addEventListener('resize', resizePetals);

  const PETAL_COLORS = ['#f5a623', '#ffbe3d', '#e35b2a', '#d4af37', '#f7e49e', '#c92a49'];

  function spawnAmbientPetal() {
    particles.push({
      kind: 'petal',
      x: Math.random() * pCanvas.width,
      y: -20,
      vx: (Math.random() - 0.5) * 0.9,
      vy: 0.7 + Math.random() * 1.15,
      size: 6 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.04,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      alpha: 0.65 + Math.random() * 0.3,
      life: 1,
      decay: 0
    });
  }

  function burstConfetti(count = 75, originX = pCanvas.width / 2, originY = pCanvas.height / 2) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 8.5;
      particles.push({
        kind: i % 3 === 0 ? 'petal' : 'spark',
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        size: 5 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        alpha: 1,
        life: 1,
        decay: 0.008 + Math.random() * 0.009
      });
    }
  }

  function animatePetals() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);

    // Keep gentle background petals sparse and dreamy
    if (particles.filter((p) => p.kind === 'petal' && p.decay === 0).length < 18 && Math.random() < 0.06) {
      spawnAmbientPetal();
    }

    particles = particles.filter((p) => {
      if (p.kind === 'spark') {
        p.vy += 0.14;
        p.vx *= 0.99;
      } else {
        p.x += Math.sin(p.rot * 1.4) * 0.35;
      }
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > pCanvas.height + 40) return false;

      pCtx.save();
      pCtx.translate(p.x, p.y);
      pCtx.rotate(p.rot);
      pCtx.globalAlpha = Math.max(0, p.alpha * p.life);
      pCtx.fillStyle = p.color;

      if (p.kind === 'petal') {
        pCtx.beginPath();
        pCtx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        pCtx.fill();
      } else {
        pCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.55);
      }
      pCtx.restore();
      return true;
    });

    requestAnimationFrame(animatePetals);
  }
  animatePetals();

  document.getElementById('petalBtn').addEventListener('click', () => {
    for (let i = 0; i < 28; i++) {
      setTimeout(() => spawnAmbientPetal(), i * 40);
    }
    burstConfetti(32, pCanvas.width - 60, pCanvas.height - 80);
    showToast(currentLang === 'gu' ? 'ફૂલોની વર્ષા! ✿' : 'Fresh marigold shower! ✿');
  });

  /* -------------------------------------------------------------------
     5. ROYAL PALACE DOORS OPENING
     ------------------------------------------------------------------- */
  const palaceGate = document.getElementById('palaceGate');
  const openGateBtn = document.getElementById('openGateBtn');

  function openPalaceDoors() {
    playCelebrationFanfare();
    palaceGate.classList.add('opening');
    burstConfetti(95, window.innerWidth / 2, window.innerHeight * 0.45);
    setTimeout(() => {
      document.body.classList.remove('gate-locked');
      palaceGate.classList.add('hidden');
      revealVisible();
      if (!foilRevealed) initScratchFoil();
      startMusic();
    }, 1150);
  }

  openGateBtn.addEventListener('click', openPalaceDoors);

  document.getElementById('replayGateBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    palaceGate.classList.remove('hidden', 'opening');
    document.body.classList.add('gate-locked');
  });

  /* -------------------------------------------------------------------
     6. SCROLL PROGRESS, STICKY NAV & SCROLL REVEAL
     ------------------------------------------------------------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const royalNav = document.getElementById('royalNav');

  window.addEventListener('scroll', () => {
    const sc = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = h > 0 ? `${Math.min(100, (sc / h) * 100)}%` : '0%';
    royalNav.classList.toggle('scrolled', sc > 240);
  });

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  function revealVisible() {
    document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));
  }
  revealVisible();

  /* -------------------------------------------------------------------
     7. LIVE COUNTDOWN TO HAST MELAP (16 FEB 2027, 5:30 PM IST)
     ------------------------------------------------------------------- */
  function updateCountdown() {
    const diff = WEDDING_TARGET - Date.now();
    if (diff <= 0) {
      document.getElementById('cdDays').textContent = '00';
      document.getElementById('cdHours').textContent = '00';
      document.getElementById('cdMins').textContent = '00';
      document.getElementById('cdSecs').textContent = '00';
      return;
    }
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    document.getElementById('cdDays').textContent = String(d).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(h).padStart(2, '0');
    document.getElementById('cdMins').textContent = String(m).padStart(2, '0');
    document.getElementById('cdSecs').textContent = String(s).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* -------------------------------------------------------------------
     8. GOLD-FOIL SCRATCH-TO-REVEAL SHUBH MUHURAT
     ------------------------------------------------------------------- */
  const sCanvas = document.getElementById('scratchCanvas');
  const sCtx = sCanvas.getContext('2d');
  const scratchStatus = document.getElementById('scratchStatus');
  const revealScratchBtn = document.getElementById('revealScratchBtn');
  const resetScratchBtn = document.getElementById('resetScratchBtn');
  let scratching = false;
  let foilRevealed = false;

  function initScratchFoil() {
    window.__scratchReady = true;
    foilRevealed = false;
    sCanvas.classList.remove('revealed');
    resetScratchBtn.hidden = true;
    revealScratchBtn.hidden = false;
    scratchStatus.textContent = '';

    const rect = sCanvas.parentElement.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width));
    const h = Math.max(200, Math.round(rect.height));
    sCanvas.width = w;
    sCanvas.height = h;

    const grad = sCtx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#a87816');
    grad.addColorStop(0.28, '#f5df96');
    grad.addColorStop(0.5, '#c99722');
    grad.addColorStop(0.75, '#fff0b3');
    grad.addColorStop(1, '#9d6c0e');
    sCtx.globalCompositeOperation = 'source-over';
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, w, h);

    // Subtle shimmer dots
    for (let i = 0; i < 420; i++) {
      sCtx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(92,58,8,0.12)';
      sCtx.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    }

    // Inner ornamental border
    sCtx.strokeStyle = 'rgba(61,10,19,0.5)';
    sCtx.lineWidth = 2;
    sCtx.strokeRect(12, 12, w - 24, h - 24);

    sCtx.fillStyle = '#3d0a13';
    sCtx.font = 'bold 20px "Cinzel", Georgia, serif';
    sCtx.textAlign = 'center';
    sCtx.fillText(currentLang === 'gu' ? 'અહીં સ્ક્રૅચ કરો ✨' : 'SCRATCH HERE ✨', w / 2, h / 2 - 8);
    sCtx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    sCtx.fillText(currentLang === 'gu' ? 'શુભ હસ્ત મેળાપ મુહૂર્ત જોવા માટે' : 'To reveal the auspicious Hast Melap date', w / 2, h / 2 + 18);
  }

  function revealFoil() {
    if (foilRevealed) return;
    foilRevealed = true;
    sCanvas.classList.add('revealed');
    resetScratchBtn.hidden = false;
    revealScratchBtn.hidden = true;
    scratchStatus.textContent = currentLang === 'gu'
      ? '🎉 શુભ મુહૂર્ત: મંગળવાર, ૧૬ ફેબ્રુઆરી ૨૦૨૭ • સાંજે ૫:૩૦ થી ૭:૩૦!'
      : '🎉 Save it! Tuesday, 16 February 2027 • 5:30 PM – 7:30 PM!';
    const r = sCanvas.getBoundingClientRect();
    burstConfetti(60, r.left + r.width / 2, r.top + r.height / 2);
    playSoftChime(523.25, 1.5, 0.06);
  }

  function scratchAt(clientX, clientY) {
    if (foilRevealed) return;
    const rect = sCanvas.getBoundingClientRect();
    const x = (clientX - rect.left) * (sCanvas.width / rect.width);
    const y = (clientY - rect.top) * (sCanvas.height / rect.height);
    sCtx.globalCompositeOperation = 'destination-out';
    sCtx.beginPath();
    sCtx.arc(x, y, 26, 0, Math.PI * 2);
    sCtx.fill();
    checkScratchPercent();
  }

  let checkCounter = 0;
  function checkScratchPercent() {
    if (++checkCounter % 8 !== 0) return;
    const data = sCtx.getImageData(0, 0, sCanvas.width, sCanvas.height).data;
    let clear = 0;
    const total = data.length / 16; // sample every 4th pixel
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] < 120) clear++;
    }
    if (clear / total > 0.42) revealFoil();
  }

  sCanvas.addEventListener('pointerdown', (e) => { scratching = true; scratchAt(e.clientX, e.clientY); });
  window.addEventListener('pointermove', (e) => { if (scratching) scratchAt(e.clientX, e.clientY); });
  window.addEventListener('pointerup', () => { scratching = false; });
  revealScratchBtn.addEventListener('click', revealFoil);
  resetScratchBtn.addEventListener('click', initScratchFoil);

  window.addEventListener('load', initScratchFoil);
  setTimeout(initScratchFoil, 300);

  /* -------------------------------------------------------------------
     9. FUN GAME 1: TEAM MIHIR VS TEAM JAIMINI BATTLE
     ------------------------------------------------------------------- */
  let votes = JSON.parse(localStorage.getItem('mj_squad_votes') || '{"mihir":52,"jaimini":48,"mine":null}');

  function renderSquadMeter() {
    const total = votes.mihir + votes.jaimini;
    const pm = Math.round((votes.mihir / total) * 100);
    const pj = 100 - pm;
    document.getElementById('meterMihir').style.width = `${pm}%`;
    document.getElementById('meterJaimini').style.width = `${pj}%`;
    document.getElementById('pctMihir').textContent = currentLang === 'gu' ? `${pm}% મિહિર` : `${pm}% Mihir`;
    document.getElementById('pctJaimini').textContent = currentLang === 'gu' ? `${pj}% જૈમિની` : `${pj}% Jaimini`;

    document.getElementById('voteMihirBtn').classList.toggle('selected', votes.mine === 'mihir');
    document.getElementById('voteJaiminiBtn').classList.toggle('selected', votes.mine === 'jaimini');
  }

  function voteSquad(team, ev) {
    votes[team] += 4;
    votes.mine = team;
    localStorage.setItem('mj_squad_votes', JSON.stringify(votes));
    renderSquadMeter();
    const quipEl = document.getElementById('squadQuip');
    if (team === 'mihir') {
      quipEl.textContent = currentLang === 'gu'
        ? '🥁 વાહ! ટીમ મિહિર જાનમાં ધમાલ મચાવવા તૈયાર છે!'
        : '🥁 Boom! Team Mihir is ready to rock the Baraat!';
    } else {
      quipEl.textContent = currentLang === 'gu'
        ? '👑 શાનદાર! ટીમ જૈમિનીના ગરબા અને સ્વાગતનો વટ પડશે!'
        : '👑 Royal choice! Team Jaimini owns the Swagat & Garba!';
    }
    const r = ev.currentTarget.getBoundingClientRect();
    burstConfetti(35, r.left + r.width / 2, r.top + r.height / 2);
    playSoftChime(team === 'mihir' ? 392 : 440, 1.1, 0.05);
  }

  document.getElementById('voteMihirBtn').addEventListener('click', (e) => voteSquad('mihir', e));
  document.getElementById('voteJaiminiBtn').addEventListener('click', (e) => voteSquad('jaimini', e));

  // Excited chips (bilingual replies!)
  const EXCITED_GU = [
    'સંગીત પ્લેલિસ્ટ અને ગરબા સ્ટેપ્સ તૈયાર રાખજો! ૧૫ ફેબ્રુઆરીએ સાંજે ૬ વાગ્યે મળીએ! 🎶💃',
    'નાગિન ડાન્સની સ્પેશિયલ પરમિશન મંજૂર છે! 🐍🥁',
    'ખાસ ટિપ: ૧૭ ફેબ્રુઆરીએ ભોજન સમારંભ માટે ભૂખ રાખજો! 🍯',
    'મિહિર અને જૈમિની તમારી સાથે સેલ્ફી લેવા આતુર છે! 📸',
  ];
  document.querySelectorAll('.ex-chip').forEach((chip, idx) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.ex-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      document.getElementById('excitedReply').textContent =
        currentLang === 'gu' ? (EXCITED_GU[idx] || chip.getAttribute('data-msg')) : chip.getAttribute('data-msg');
      playSoftChime(493.88, 0.9, 0.04);
    });
  });

  /* -------------------------------------------------------------------
     10. FUN GAME 2: SPIN THE ROYAL BARAAT FORTUNE WHEEL
     ------------------------------------------------------------------- */
  const wheelCanvas = document.getElementById('fortuneWheel');
  const wCtx = wheelCanvas.getContext('2d');
  const WHEEL_SLICES_EN = [
    { label: 'Sangeet\nStar', color: '#8b1c2e', msg: '🎶 Certified Sangeet & Dandiya Champion! Everyone’s copying your moves on 15 Feb!' },
    { label: 'Feast\nVIP', color: '#0f5e55', msg: '🍯 Official Gulab Jamun Inspector — first in line at the Bhojan Samarambh!' },
    { label: 'Baraat\nStar', color: '#c48a14', msg: '🥁 Lead Naagin Dancer of the Jaan! Bring extra energy on 16 Feb at 2 PM!' },
    { label: 'Selfie\nRoyalty', color: '#5c1424', msg: '📸 Royal Selfie Champion! Expect 147 family group photos with Mihir & Jaimini!' },
    { label: 'Happy\nTears', color: '#144c44', msg: '🥹 Sweetest Heart! Caught smiling & tearing up happily during Hast Melap!' },
    { label: 'Joota\nPro', color: '#9f6b0c', msg: '👟 Master Negotiator! You’re leading the epic Joota Chupai deal!' },
  ];
  const WHEEL_SLICES_GU = [
    { label: 'સંગીત-ગરબા\nસ્ટાર', color: '#8b1c2e', msg: '🎶 સંગીત અને ગરબા ચેમ્પિયન! ૧૫ ફેબ્રુઆરીએ સૌ તમારા સ્ટેપ કોપી કરશે!' },
    { label: 'ભોજન\nVIP', color: '#0f5e55', msg: '🍯 મીઠાઈ એક્સપર્ટ! ૧૭ ફેબ્રુઆરીએ ભોજન સમારંભમાં તમારી ફર્સ્ટ લાઇન!' },
    { label: 'જાનના\nહીરો', color: '#c48a14', msg: '🥁 જાનના બેસ્ટ ડાન્સર! ૧૬ ફેબ્રુઆરીએ બપોરે ૨ વાગ્યે ધમાલ પાક્કી!' },
    { label: 'સેલ્ફી\nસ્ટાર', color: '#5c1424', msg: '📸 સેલ્ફી ચેમ્પિયન! મિહિર-જૈમિની સાથે ૧૦૦+ ફોટા પાક્કા!' },
    { label: 'પ્રેમાળ\nઆશીર્વાદ', color: '#144c44', msg: '🥹 સૌથી મીઠું હૃદય! હસ્ત મેળાપ સમયે ખુશીના આંસુ આવી જશે!' },
    { label: 'જૂતા\nમાસ્ટર', color: '#9f6b0c', msg: '👟 જૂતા છુપાઈના સુપરસ્ટાર! નેગોશિએશનની જવાબદારી તમારી!' },
  ];

  let wheelAngle = 0;
  let spinning = false;

  function drawFortuneWheel() {
    const slices = currentLang === 'gu' ? WHEEL_SLICES_GU : WHEEL_SLICES_EN;
    const cx = wheelCanvas.width / 2;
    const cy = wheelCanvas.height / 2;
    const r = cx - 4;
    const arc = (Math.PI * 2) / slices.length;

    wCtx.clearRect(0, 0, wheelCanvas.width, wheelCanvas.height);

    slices.forEach((slice, i) => {
      const start = i * arc - Math.PI / 2;
      wCtx.beginPath();
      wCtx.moveTo(cx, cy);
      wCtx.arc(cx, cy, r, start, start + arc);
      wCtx.closePath();
      wCtx.fillStyle = slice.color;
      wCtx.fill();
      wCtx.strokeStyle = '#f5df96';
      wCtx.lineWidth = 2;
      wCtx.stroke();

      wCtx.save();
      wCtx.translate(cx, cy);
      wCtx.rotate(start + arc / 2);
      wCtx.fillStyle = '#fff5d1';
      wCtx.font = currentLang === 'gu' ? 'bold 12px "Noto Serif Gujarati", sans-serif' : 'bold 12px "Plus Jakarta Sans", sans-serif';
      wCtx.textAlign = 'right';
      const lines = slice.label.split('\n');
      lines.forEach((line, li) => {
        wCtx.fillText(line, r - 18, (li - (lines.length - 1) / 2) * 14 + 4);
      });
      wCtx.restore();
    });
  }

  document.getElementById('spinBtn').addEventListener('click', () => {
    if (spinning) return;
    spinning = true;
    const btn = document.getElementById('spinBtn');
    btn.disabled = true;

    const slices = currentLang === 'gu' ? WHEEL_SLICES_GU : WHEEL_SLICES_EN;
    const chosenIdx = Math.floor(Math.random() * slices.length);
    const sliceDeg = 360 / slices.length;
    const targetOffset = 360 - (chosenIdx * sliceDeg + sliceDeg / 2);
    const extraSpins = 5 * 360;
    const currentMod = wheelAngle % 360;
    wheelAngle += extraSpins + ((targetOffset - currentMod + 360) % 360);

    wheelCanvas.style.transform = `rotate(${wheelAngle}deg)`;
    playSoftChime(329.63, 1.0, 0.05);

    setTimeout(() => {
      spinning = false;
      btn.disabled = false;
      document.getElementById('fortuneResult').innerHTML = slices[chosenIdx].msg;
      const r = wheelCanvas.getBoundingClientRect();
      burstConfetti(48, r.left + r.width / 2, r.top + r.height / 2);
      playCelebrationFanfare();
    }, 4250);
  });

  /* -------------------------------------------------------------------
     11. FUN GAME 3: INTERACTIVE SACRED DIYA WALL
     ------------------------------------------------------------------- */
  const diyaBtns = document.querySelectorAll('.diya-btn');
  let litCount = 0;

  function updateDiyaStatus() {
    const el = document.getElementById('diyaStatus');
    if (litCount === diyaBtns.length) {
      el.textContent = currentLang === 'gu'
        ? '✨ બધા ૭ દીવા પ્રગટી ઊઠ્યા! મિહિર અને જૈમિનીને આપના પાવન આશીર્વાદ મળ્યા!'
        : '✨ All 7 sacred diyas illuminated! May Maa Umiya bless Mihir & Jaimini forever!';
    } else if (currentLang === 'gu') {
      el.textContent = `${litCount} / ૭ દીવા પ્રગટ્યા — આશીર્વાદ આપવા દીવા પર ટૅપ કરો!`;
    } else {
      el.textContent = `${litCount} / 7 diyas illuminated — tap to send blessings!`;
    }
  }

  diyaBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      if (!btn.classList.contains('lit')) {
        btn.classList.add('lit');
        litCount++;
        playSoftChime(RAAG_NOTES[idx % RAAG_NOTES.length], 1.4, 0.055);
        const r = btn.getBoundingClientRect();
        burstConfetti(16, r.left + r.width / 2, r.top + 8);
        if (litCount === diyaBtns.length) {
          burstConfetti(85, window.innerWidth / 2, r.top);
          playCelebrationFanfare();
        }
        updateDiyaStatus();
      }
    });
  });

  /* -------------------------------------------------------------------
     12. CALENDAR (.ICS) DOWNLOADS & SHARE LINKS
     ------------------------------------------------------------------- */
  const CAL_EVENTS = {
    ganesh: {
      title: 'Ganesh Sthapna & Lagn Vadhavvanu - Mihir & Jaimini',
      start: '20270214T180000',
      end: '20270214T193000',
      loc: 'Ramjinagar Bhag-1, Juna Laxmipura, Palanpur, Gujarat',
      desc: 'Ganesh Sthapna (6:00 PM) and Lagn Vadhavvanu Muhurt (6:00-7:00 PM). Samvat 2083 Maha Sud-8.'
    },
    dandiya: {
      title: 'Sangeet & Dandiya Raas - Mihir & Jaimini Wedding',
      start: '20270215T180000',
      end: '20270215T230000',
      loc: 'Shree 31 Gam Kadva Patidar Samaj Vadi, Behind Sadhimata Mandir, Gathaman Road, Palanpur, Gujarat',
      desc: 'Join us for a joyful evening of Sangeet, dance performances & Dandiya Raas!'
    },
    wedding: {
      title: 'Mihir weds Jaimini - Jaan Prasthan & Hast Melap',
      start: '20270216T140000',
      end: '20270216T193000',
      loc: 'Shree 31 Gam Kadva Patidar Samaj Vadi, Behind Sadhimata Mandir, Gathaman Road, Palanpur, Gujarat',
      desc: 'Jaan Prasthan at 2:00 PM from residence; Hast Melap 5:30 PM - 7:30 PM. Samvat 2083 Maha Sud-10.'
    },
    feast: {
      title: 'Bhojan Samarambh - Mihir & Jaimini Wedding Feast',
      start: '20270217T180000',
      end: '20270217T223000',
      loc: 'Shree 31 Gam Kadva Patidar Samaj Vadi, Behind Sadhimata Mandir, Gathaman Road, Palanpur, Gujarat',
      desc: 'Grand wedding feast (Bhojan Samarambh) from 6:00 PM onwards. Samvat 2083 Maha Sud-11.'
    }
  };

  function downloadICS(key) {
    const ev = CAL_EVENTS[key] || CAL_EVENTS.wedding;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Mihir Weds Jaimini//Royal Wedding//EN',
      'BEGIN:VEVENT',
      `DTSTART;TZID=Asia/Kolkata:${ev.start}`,
      `DTEND;TZID=Asia/Kolkata:${ev.end}`,
      `SUMMARY:${ev.title}`,
      `DESCRIPTION:${ev.desc}`,
      `LOCATION:${ev.loc}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mihir-jaimini-${key}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(currentLang === 'gu' ? 'કેલેન્ડર ફાઈલ ડાઉનલોડ થઈ!' : 'Calendar invite saved!');
  }

  document.getElementById('heroCalendarBtn').addEventListener('click', () => downloadICS('wedding'));
  document.querySelectorAll('.cal-btn').forEach((btn) => {
    btn.addEventListener('click', () => downloadICS(btn.getAttribute('data-event')));
  });

  // Hero WhatsApp Share
  const shareText = encodeURIComponent(
    '✨ || Shree Ganeshay Namah || ✨\n\nYou are warmly invited to the royal wedding celebration of *MIHIR & JAIMINI*!\n\n📅 14–17 February 2027 (Hast Melap: Tue, 16 Feb • 5:30 PM – 7:30 PM)\n📍 Shree 31 Gam Kadva Patidar Samaj Vadi, Gathaman Road, Palanpur\n\nWith love,\nMr. Anilbhai Karshanbhai Rod (Patel) & Mrs. Shantaben\n📞 +91 99795 65101'
  );
  document.getElementById('heroShareBtn').href = `https://wa.me/?text=${shareText}`;

  // Copy address buttons
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const txt = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(txt);
        showToast(currentLang === 'gu' ? 'સરનામું કૉપિ થયું!' : 'Venue address copied!');
      } catch {
        showToast(txt);
      }
    });
  });

  /* -------------------------------------------------------------------
     13. RSVP & LOCAL BLESSINGS WALL (WITH WHATSAPP DIRECT)
     ------------------------------------------------------------------- */
  const DEFAULT_WISHES = [
    {
      name: 'Rod (Patel) Family',
      squad: 'Hosts',
      wish: 'We cannot wait to welcome every dear friend and relative to Palanpur for four unforgettable days of love, garba, and blessings! 🙏✨'
    },
    {
      name: 'Kantilal & Manjulaben Family',
      squad: 'Team Jaimini 👑',
      wish: 'May Lord Ganesh and Maa Umiya bless Mihir & Jaimini with endless laughter, harmony, and togetherness forever! ❤️'
    }
  ];

  function loadWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem('mj_wishes') || 'null');
      return Array.isArray(saved) && saved.length ? saved : DEFAULT_WISHES;
    } catch {
      return DEFAULT_WISHES;
    }
  }

  function escapeHTML(str) {
    return str.replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function renderWishes() {
    const list = document.getElementById('wishesList');
    const wishes = loadWishes();
    list.innerHTML = wishes.map((w) => `
      <div class="wish-card">
        <div class="wish-head">
          <span class="wish-author">${escapeHTML(w.name)}</span>
          <span class="wish-badge">${escapeHTML(w.squad)}</span>
        </div>
        <p class="wish-body">“${escapeHTML(w.wish)}”</p>
      </div>
    `).join('');
  }
  renderWishes();

  document.getElementById('rsvpForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guestName').value.trim();
    const count = document.getElementById('guestCount').value;
    const squad = document.getElementById('guestSquad').value;
    const wish = document.getElementById('guestWish').value.trim() || 'Wishing Mihir & Jaimini a lifetime of joy, love, and laughter! ✨';
    const events = Array.from(document.querySelectorAll('input[name="ev"]:checked')).map((i) => i.value);

    const wishes = loadWishes();
    wishes.unshift({ name, squad, wish });
    localStorage.setItem('mj_wishes', JSON.stringify(wishes.slice(0, 30)));
    renderWishes();

    const waMsg = encodeURIComponent(
      `🙏 *RSVP — Mihir & Jaimini Wedding*\n\n👤 Name: ${name}\n👥 Guests: ${count}\n🎉 Squad: ${squad}\n📅 Joining: ${events.join(', ') || 'All Events'}\n💌 Blessing: ${wish}`
    );
    document.getElementById('waSendLink').href = `https://wa.me/${HOST_PHONE}?text=${waMsg}`;
    document.getElementById('whatsappConfirm').hidden = false;

    burstConfetti(55, window.innerWidth / 2, window.innerHeight * 0.65);
    playSoftChime(523.25, 1.5, 0.06);
    showToast(currentLang === 'gu' ? 'તમારી શુભેચ્છા ઉમેરાઈ ગઈ!' : 'Blessing added to the Royal Guestbook!');
  });

  /* -------------------------------------------------------------------
     14. INITIALIZE
     ------------------------------------------------------------------- */
  applyLanguage(currentLang);
  drawFortuneWheel();
  renderSquadMeter();
  updateDiyaStatus();
})();
