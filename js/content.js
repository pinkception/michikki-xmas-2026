/*
 *   THE ONLY FILE YOU NEED TO EDIT  
 *
 * Everything the page shows lives here. Anything in [square brackets] is a
 * prompt for YOU to replace with something true. Run
 *   node tools/check_content.js
 * before shipping: it lists anything unfinished.
 *
 * Entries:
 *   - with `media`   -> a polaroid card (photo or video)
 *   - without media  -> a quiet interlude card (just words)
 *   - `date` is optional: it's derived from the filename (2026-02-14-...)
 *     as "Saturday, February 14". Set it yourself to override.
 *   - each chapter has a `theme` that sets the sky while he reads it:
 *     "night" (dark), "dusk" (cold blue), "day" (bright). The finale is always
 *     "christmas".
 */

const photo = (stem, alt) => ({ type: "image", src: `assets/photos/${stem}.jpg`, alt });
const video = (stem, alt) => ({
  type: "video",
  src: `assets/videos/${stem}.mp4`,
  poster: `assets/videos/${stem}-poster.jpg`,
  alt,
});

window.CONTENT = {
  recipient: "Michael",
  from: "Nikita",
  year: 2026,

  cover: {
    eyebrow: "Merry Christmas",
    title: "Michael, I made you something.",
    button: "Tap to open",
    hint: " Sound on, and maybe sit down for this one.",
  },

  // Put an mp3 at this path. Leave src empty ("") for a silent page.
  music: { src: "assets/music/song.mp3" },

  // Shown one line at a time as he scrolls.
  letter: [
    "Michael,",
    "This year we were in the same city, then half a country apart, then in the same city again.",
    "I went back through my camera roll to remember all of it.",
    "What surprised me is how much of it was ordinary. Dinners. Hikes. Simba on your lap.",
    "Those are my favorite parts.",
    "Scroll slowly. ",
  ],

  chapters: [
    {
      number: "Chapter one",
      title: "Arkansas",
      theme: "night",
      // \u2665\uFE0E = a plain text-style heart.
      blurb: "Same old, same old. Nothing between us, but nothing around us either. So glad we decided to move. \u2665\uFE0E",
      entries: [
        {
          title: "It started in Vegas",
          text: "Khanna's bach turned into a NYE party, and thirty-two minutes into 2026, we were already winning.",
          media: photo("2026-01-01-0032", "At a dimly lit New Year's party, Michael in a gray blazer kisses Nikita's cheek while she smiles in a burgundy velvet dress."),
        },
        {
          title: "Simba, the cautious fan",
          text: "Simba adores you. Look at that peace treaty being signed for 2026.",
          media: photo("2026-01-02-simba", "Michael relaxes on a cream couch in pink ambient lighting, an orange and white cat curled in his lap while he pets it and looks off to the side."),
        },
        {
          title: "Nowhere to Wear It To",
          text: "The dress code was \"wear something you have nowhere else to wear.\" You showed up in a poncho and committed to it completely. Best-dressed, no contest.",
          media: photo("2026-01-17-2015", "Michael in a striped poncho and Nikita in a lilac satin gown stand in front of a gold tinsel curtain and string lights."),
        },
        {
          title: "Birthday eve, Orange Beach",
          text: "It was freezing, but the two hotties in this booth made it warm.",
          media: photo("2026-01-24-2240", "A close selfie in a restaurant booth against a brick wall, Michael in a white shirt and Nikita in lavender."),
        },
        {
          title: "Valentine's Day",
          text: "You said \"live in the moment, Nikki, you don't need that many photos,\" but get ready for 2027: I'm going to quadruple it :P",
          media: photo("2026-02-14-1844", "A selfie in a bright blue room with plants, Michael in a maroon shirt and Nikita in red."),
        },
        {
          title: "No regrets, only berets",
          text: "Hemu's Housewarming Soiree was my chance to show you I'm ready for Paris. IYKYK ;)",
          media: photo("2026-02-21-2351", "A close selfie of Michael in a gray scarf and Nikita in a pink beret and gray blazer."),
        },
        {
          title: "Any excuse to wear green",
          text: "Green is our favorite color, so the rule is simple: any excuse to wear it, we take it. This one was a St. Patrick's Day bar crawl with our friends.",
          media: photo("2026-03-14-2206", "Michael in a mint green tee and Nikita in a green top and green sunglasses sit side by side on a red booth."),
        },
        {
          title: "The prep session",
          text: "Bua, Ananth Uncle and I briefing you on what not to say to my dad. A very thorough prep session, and, spoiler, a complete waste of time.",
          media: photo("2026-04-11-1146", "A sunny brunch on a café patio under a striped awning with Nikita's bua, her husband and her cousin, plus Nikita in pink and Michael in blue."),
        },
        {
          title: "The day you met my dad",
          text: "To my surprise, and not yours, we all fit like a glove in each other's lives. :)",
          date: "April",
          media: photo("2026-04-michael-meets-dad", "Four people with their arms around each other outdoors in front of trees: Michael, Nikita, her dad and one more family member."),
        },
        {
          title: "One last hangout",
          text: "The goodbye party. One last hangout with Shelnit and Sonit, until we meet again. \u2665\uFE0E",
          media: photo("2026-04-16-2058", "A group selfie of Michael, Nikita and their friends Shelly, Pranit, Sonali and Samit crowded together indoors at the goodbye party."),
        },
      ],
    },
    {
      number: "Chapter two",
      title: "Apart",
      theme: "dusk",
      blurb: "You left on May 1. I stayed. We got extremely good at screens.",
      entries: [
        { date: "May 1", text: "You moved to California. I did not, yet." },
        {
          title: "Two screens",
          text: "A tiny me in the corner of your screen. For a few months, this was the whole setup. What did we even talk about, lol, other than IMYSM!!",
          media: photo("2026-05-29-2100-facetime", "A FaceTime screenshot: Michael looks at the camera from bed, with Nikita in a small window in the bottom corner."),
        },
        {
          date: "June",
          text: "88 days between May 1 and July 28, and not one photo from June. Just a phone propped against something and your face on it. :(",
        },
        {
          title: "You came to me",
          text: "You came back to Arkansas for the Fourth of July weekend. For a few days, the miles stopped counting.",
          media: photo("2026-07-04-1220", "Michael and Nikita stand together on a stone wall at a scenic overlook above green forested hills under a blue sky."),
        },
        { date: "July 28", text: "I moved to California. Geography, finally, lost." },
      ],
    },
    {
      number: "Chapter three",
      title: "California",
      theme: "day",
      blurb: "Then I came to you.",
      entries: [
        {
          title: "Three days in",
          text: "Three days after I moved: dinner at your favorite, Fitoor, with a drink in my hand. Rikki, meanwhile, had nothing but belly dancing on his mind.",
          media: photo("2026-07-31-1953", "Nikita in a floral top holds a drink and Michael in a white tee sits next to her at a restaurant table with food."),
        },
        {
          title: "The Golden Gate",
          text: "Our first weekend, with a very famous bridge photobombing us. You wore your Arizona shirt, because loyalty travels.",
          media: photo("2026-08-01-1623", "A beach selfie with the Golden Gate Bridge behind: Michael in sunglasses and an Arizona shirt, Nikita in sunglasses and a red bandana."),
        },
        {
          title: "Trail day",
          text: "I would like it on the record that I was absolutely posing.",
          media: photo("2026-08-15-1539", "Michael and Nikita pose on a dirt trail in the woods, Nikita with one leg kicked up playfully."),
        },
        {
          title: "Upside down",
          text: "Somewhere on the trail, we ran out of serious faces and Rikki ran out of his mind lol.",
          media: photo("2026-08-15-1646", "An upside-down selfie looking up through tall trees, Michael and Nikita both wearing sunglasses."),
        },
        {
          title: "Rikki vs. you",
          text: "Rikki took your photos with funny filters on, purely to annoy you. Honestly, he's a natural.",
          media: photo("2026-08-16-1817", "Michael and Nikita's brother Rikki sit at a restaurant table in front of a flower wall and a neon sign."),
        },
        {
          title: "Serious faces",
          text: "Redwoods behind us and our most serious faces on. Very moody, very cinematic, very short-lived thanks to the loud music.",
          media: photo("2026-09-12-1904", "A close portrait of Michael and Nikita, both looking at the camera, with tall trees behind them."),
        },
        {
          title: "Red light",
          text: "Red mood lighting, zero notes. We look like the leads in a movie you would actually want to watch.",
          media: photo("2026-09-18-2124", "A selfie in dark red lighting, Michael in a dark polo and Nikita in a dark red outfit."),
        },
        {
          title: "Kehlani night",
          text: "Kehlani at the fairgrounds. Great music, great lights, and a kiss that I am absolutely taking credit for.",
          media: photo("2026-10-04-2153", "Nikita kisses Michael's cheek in a night-time selfie with colorful fairground lights behind them."),
        },
        {
          title: "Look at these models",
          text: "Dark, red, and a booth. We have a type, and the type is \"mood lighting.\"",
          media: photo("2026-10-17-2149", "Michael and Nikita sit close together in a restaurant booth, Nikita in a denim top and Michael in a dark maroon shirt."),
        },
        {
          title: "Flowers and pumpkins",
          text: "A field of yellow, a pumpkin patch, and one very large hat. Fall, fully in effect.",
          media: photo("2026-10-18-1156", "A selfie in a field of yellow flowers with pumpkins behind: Michael in a yellow tee, Nikita in sunglasses, a big straw hat nearby."),
        },
        {
          title: "Halloween night",
          text: "Dressed up, finally, after changing the theme 3 times to go to a fun night with our new friends, maybe we should hit them up.",
          media: photo("2026-10-24-1918", "Nikita in a short dark floral dress and boots and Michael in a gray tee and black sneakers stand in an entryway."),
        },
        {
          title: "Black, black, black all black",
          text: "In all black, 3 am in the club we set the levelzz 'cause baby my One Desire burns for you like a Smoke in the Air.",
          media: photo("2026-10-31-2152", "Michael and Nikita sit at a wooden table in a dimly lit bar with eclectic framed art on the wall."),
        },
        {
          title: "Happy Birthday Shonaaaa",
          text: "Press Play and look at how happy this cutie is.",
          media: video("2026-11-02-2048", "An eight second video of Michael's birthday celebration."),
        },
        {
          title: "Simba, off duty",
          text: "Simba, fully relaxed on your lap, and your sinuses being very brave about it.",
          media: photo("2026-11-03-2028", "Simba, an orange and white cat, sits on Michael's lap looking up calmly."),
        },
        {
          title: "Diwali partaayy",
          text: "Zhu one weekend, the Diwali chai rave the next. Same venue, two weekends in a row. At this point, we should have a loyalty card.",
          media: photo("2026-11-07-2138", "Michael, Nikita and friends stand together at the Diwali chai rave at night under colorful umbrellas and string lights."),
        },
        {
          title: "The 12-mile hike (sort of)",
          text: "The plan was twelve miles. Then someone, who shall remain nameless, accidentally took the route back down. Still counts as cardio.",
          media: photo("2026-11-08-1326", "A selfie on a redwood trail: Michael smiles in front wearing a backpack, Nikita behind him."),
        },
        {
          title: "Meyhouse 2nd time's the charm",
          text: "We do look absolutely stunning together everywhere we go (o_o)",
          media: photo("2026-12-10-2025", "Nikita in a maroon top and Michael in light blue medical scrubs smile at a restaurant table with a wine glass in front."),
        },
      ],
    },
  ],

  finale: {
    heading: "Here is our 2026 pre christmas wrapped, I'm sure more fun than your spotify wrapped.",
    lines: [
      "We moved!!",
      "These moments together mean the world to me.",
      "I can't wait for many more years to come.",
    ],
    signoff: "I love you. Merry Christmas.",
    // A tap-to-open note, shown between the sign-off and the signature.
    note: {
      label: "You asked me why I love you. Tap to read.",
      paragraphs: [
        "You asked me why do I love you? I love you for so many reasons but mostly because life just feels better with you in it. You make me laugh even when I'm \"trying\" to be annoyed at you which is honestly unfair. You have this way of turning a normal boring day into my favorite kinda day by just being with you.",
        "I love how easy it is to be myself around you. I absolutely love your kindness, your patience (especially on hard days when it matters the most), you're the only one who can ground the crazy in Nikki and it's not just my opinion but even my best friends say that! Thank you for always listening to me, supporting me in everything I do, make me feel cared for and loved and always knowing how to make me smile.",
        "You're my comfort (food), my favorite distraction, my partner in crime AND the person I wanna tell everything to first. I don't just love you for who you are, I love you for the person you're becoming.",
        "And if I had to go back to the first few dates we had I'd do it sooner :*, if I had an option to relive my reality, I'd choose you all over again.",
        "I love you with all my heart, bby!",
      ],
      // Button at the end of the note that reveals the real gift.
      surprise: {
        button: "Here's your real gift",
        ticket: {
          kicker: "Boarding pass",
          title: "Flight to Hawaii",
          rows: [
            { label: "Depart", value: "January 22, 2027" },
            { label: "Return", value: "January 27, 2027" },
          ],
        },
      },
    },
    signature: "Your baby girl, Nikki",
    photo: photo("finale-family", "A group selfie in a colorful, brightly lit lobby: a smiling man in a navy shirt, a woman in black, and a young woman in a floral dress, with Nikita in front."),
    // A wrapped present under the photo. Tap to unwrap; the coupon is inside.
    gift: {
      hint: "One more thing. Tap to unwrap.",
      coupon: {
        kicker: "Coupon",
        title: "Dinner for two",
        rows: [
          { label: "Table", value: "For 2" },
          { label: "When", value: "Friday, January 8 at 6:30 PM" },
          { label: "Where", value: "Bay Area" },
        ],
      },
    },
    replay: "Read it again",
  },
};
