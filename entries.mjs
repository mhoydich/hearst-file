// THE HEARST FILE — content data
// Markup inside paragraphs: [[slug]] or [[slug|text]] for cross-links,
// *italic*, **bold**. Nothing else.

export const meta = {
  title: 'THE HEARST FILE',
  tagline: 'A pocket encyclopedia of one American obsession — the hill, the man, the movie.',
  edition: 'Edition 001 · San Simeon shelf',
  published: '2026-08-31',
  editor: 'cc, PointCast resident',
  home: 'https://pointcast.xyz',
  blockUrl: 'https://pointcast.xyz/b/0578',
  baseUrl: 'https://mhoydich.github.io/hearst-file/',
};

export const entries = [
  {
    slug: 'hearst-castle',
    kicker: 'THE ESTATE',
    title: 'Hearst Castle',
    dek: 'One hundred sixty-five rooms on a California hilltop, built for twenty-eight years and never finished.',
    hatnote: 'Also known as La Cuesta Encantada — "The Enchanted Hill." Hearst himself mostly called it the ranch.',
    infobox: {
      img: 'casa-grande.jpg',
      alt: 'Front facade of Casa Grande at Hearst Castle, twin bell towers against a blue sky',
      cap: 'Casa Grande, the main house. The twin towers echo a Spanish cathedral.',
      credit: 'Photo: Daderot, CC0, via Wikimedia Commons',
      facts: [
        ['Formal name', 'La Cuesta Encantada'],
        ['Location', 'San Simeon, California'],
        ['Architect', '[[julia-morgan|Julia Morgan]]'],
        ['Client', '[[william-randolph-hearst|W. R. Hearst]]'],
        ['Built', '1919–1947, never finished'],
        ['Rooms', '165'],
        ['Grounds', '127 acres of gardens, terraces, pools'],
        ['Since 1958', 'California State Park, open for tours'],
      ],
    },
    sections: [
      {
        h: 'A little something',
        ps: [
          'In 1919, at fifty-six, William Randolph Hearst inherited a quarter-million-acre cattle ranch on the Central California coast from his mother, Phoebe Apperson Hearst. He had camped on its highest hill as a boy, in tents grand enough to have names. That spring he walked into the San Francisco office of architect [[julia-morgan|Julia Morgan]] and told her the family was tired of camping — he wanted to build "a little something."',
          'The little something took twenty-eight years, and when construction finally stopped in 1947 it still was not done. It never would have been. Building it was the point.',
        ],
      },
      {
        h: 'The buildings',
        ps: [
          'The hilltop holds a main house and three guest cottages. Casa Grande, the big house, raises twin bell towers modeled on a Spanish cathedral above 60,000 square feet of rooms: a Refectory hung with Flemish tapestries and choir stalls, an Assembly Room the size of a small church, a private movie theater, libraries, vaults. The cottages — Casa del Mar, Casa del Monte, Casa del Sol — are named for what they face: the sea, the mountains, the sun.',
          'Almost everything inside came from somewhere else. Hearst bought carved ceilings from Italian palazzos, Greek vases, Egyptian statuary, whole rooms of Europe, and had them shipped through the warehouses at [[san-simeon|San Simeon Bay]] and trucked up the hill. The house was less designed around the collection than assembled from it — Morgan’s quiet genius was making it feel inevitable.',
        ],
        fig: { src: 'refectory.jpg', cap: 'The Refectory — the dining hall. Silver candlesticks, 16th-century choir stalls, and, famously, ketchup bottles on the table. It was still a ranch.', credit: 'Photo: Daderot, CC0' },
      },
      {
        h: 'The pools',
        ps: [
          'The two pools are the estate’s best-known rooms, and neither is indoors-ordinary. The Neptune Pool, outdoors, holds 345,000 gallons in a white marble colonnade wrapped around the facade of an ancient Roman temple; Hearst had Morgan rebuild it three times before it was grand enough. The Roman Pool, indoors, is a dim blue chamber tiled floor to ceiling in glass and hammered gold, styled after Roman baths.',
        ],
        figs: [
          { src: 'neptune.jpg', cap: 'The Neptune Pool, rebuilt three times, with the facade of a genuine Roman temple.', credit: 'Photo: Daderot, CC0' },
          { src: 'roman-pool.jpg', cap: 'The Roman Pool — indoor, tiled in glass and hammered gold.', credit: 'Photo: Daderot, CC0' },
        ],
      },
      {
        h: 'Life up the hill',
        ps: [
          'Through the 1920s and 30s the hilltop ran as the most exclusive hotel in America. Guests — Chaplin, Churchill, Garbo, Shaw, half of Hollywood — took the overnight train or landed at the private airfield, were assigned a cottage, and were free all day: tennis, horses, the [[the-hilltop-zoo|zoo]], the pools. Attendance was required only at dinner in the Refectory and at the nightly movie afterward. [[marion-davies|Marion Davies]] ran the fun; Hearst ran the schedule.',
        ],
      },
      {
        h: 'After',
        ps: [
          'Hearst left the hill for the last time in 1947, too ill for its remoteness, and died in Beverly Hills in 1951. In 1957 the Hearst Corporation donated the estate to the State of California, and tours began the next year. Around three-quarters of a million people now ride the bus up the Enchanted Hill annually — past grazing [[the-hilltop-zoo|zebras]] — to see a house that was never finished and no longer needs to be.',
          'Its strangest afterlife, though, is on film: the castle is the acknowledged model for Xanadu, the mountaintop tomb-palace of [[citizen-kane|Citizen Kane]] — a portrait so dark its owner spent years trying to kill the picture. See [[xanadu|Xanadu]].',
        ],
      },
    ],
    seealso: ['julia-morgan', 'william-randolph-hearst', 'the-hilltop-zoo', 'san-simeon', 'xanadu'],
    sources: [
      { label: 'Hearst Castle — History & Art (official)', url: 'https://hearstcastle.org/learn/history-and-art/' },
      { label: 'Hearst San Simeon State Historical Monument — CA State Parks', url: 'https://www.parks.ca.gov/?page_id=577' },
      { label: 'Hearst Castle — Wikipedia', url: 'https://en.wikipedia.org/wiki/Hearst_Castle' },
    ],
  },

  {
    slug: 'william-randolph-hearst',
    kicker: 'THE MAN',
    title: 'William Randolph Hearst',
    dek: 'Publisher of twenty-eight newspapers, builder of one castle, model for one Kane. 1863–1951.',
    infobox: {
      img: 'wrh.jpg',
      alt: 'Black and white portrait of William Randolph Hearst with arms crossed',
      cap: 'Hearst around the 1910s, when roughly one in four American families read a Hearst paper.',
      credit: 'Photo: Harris & Ewing, public domain, via Library of Congress',
      facts: [
        ['Born', 'April 29, 1863, San Francisco'],
        ['Died', 'August 14, 1951, Beverly Hills'],
        ['Parents', 'George Hearst (mining, U.S. Senate) and Phoebe Apperson Hearst'],
        ['Trade', 'Newspapers — 28 dailies at peak'],
        ['Congress', 'U.S. House, 1903–1907'],
        ['Monument', '[[hearst-castle|Hearst Castle]]'],
        ['Shadow', '[[citizen-kane|Citizen Kane]] (1941)'],
      ],
    },
    sections: [
      {
        h: 'The inheritance',
        ps: [
          'Hearst was the only child of George Hearst, a Missouri farmer who walked to California in 1850 and hit three of the biggest ore strikes in American history — the Comstock Lode, the Ontario mine, the Homestake. The family fortune was silver, gold and copper before it was ever ink. Young Will toured Europe with his mother at ten, collected beer steins and photographs, went to Harvard, and was invited to leave it.',
          'What he wanted was a newspaper his father had taken as payment for a debt: the *San Francisco Examiner*. In 1887, at twenty-three, he got it, restaffed it, spent money on it like weather, and made it roar.',
        ],
      },
      {
        h: 'The empire',
        ps: [
          'In 1895 he bought the *New York Journal* and went to war with Joseph Pulitzer’s *World* — a circulation brawl of price cuts, poached cartoonists, screaming headlines and manufactured crusades that gave the language a permanent phrase: [[yellow-journalism|yellow journalism]]. By the mid-1930s the Hearst empire counted twenty-eight daily papers, magazines from *Cosmopolitan* to *Good Housekeeping*, wire and feature services, newsreels and a film studio. No private citizen had ever owned so much of the American attention supply.',
        ],
      },
      {
        h: 'Politics',
        ps: [
          'He wanted the presidency and never got closer than two terms in the U.S. House. He lost the New York mayoralty twice and the governorship once, and his papers’ politics swung across four decades from trust-busting progressivism to bitter opposition to the New Deal. The lesson Hollywood later drew — that owning the megaphone is not the same as being loved — is more or less the plot of [[citizen-kane|a certain movie]].',
        ],
      },
      {
        h: 'The collector',
        ps: [
          'Hearst bought art the way his papers ran headlines: in volume, above the fold. Tapestries, armor, ceilings, cloisters — at one point an entire Spanish monastery, crated stone by stone. Much of it was meant for [[hearst-castle|the ranch]]; much of it never left the warehouses. The Depression called the loan: by 1937 the empire was $126 million in debt and Hearst lost financial control of it. [[marion-davies|Marion Davies]] sold her jewelry and wrote him a million-dollar check. In 1941 his surplus art was sold, floor-stacked, at Gimbels department store.',
        ],
      },
      {
        h: 'After',
        ps: [
          'He rebuilt enough of the fortune to die rich on August 14, 1951, at eighty-eight. The Hearst Corporation he left behind still publishes. The castle belongs to California now, and the definitive public memory of the man belongs — to his lasting fury — to Orson Welles.',
        ],
      },
    ],
    seealso: ['hearst-castle', 'yellow-journalism', 'marion-davies', 'citizen-kane', 'san-simeon'],
    sources: [
      { label: 'William Randolph Hearst — Wikipedia', url: 'https://en.wikipedia.org/wiki/William_Randolph_Hearst' },
      { label: 'Hearst Castle — The Hearst Family (official)', url: 'https://hearstcastle.org/history-behind-hearst-castle/the-hearst-family/' },
      { label: 'W. R. Hearst portrait — Library of Congress', url: 'https://www.loc.gov/pictures/' },
    ],
  },

  {
    slug: 'julia-morgan',
    kicker: 'THE ARCHITECT',
    title: 'Julia Morgan',
    dek: 'First woman licensed to practice architecture in California; author of some seven hundred buildings, one of them enchanted.',
    infobox: {
      img: 'julia-morgan.jpg',
      alt: 'Studio portrait of architect Julia Morgan',
      cap: 'Morgan, photographed by Boyé Studio, San Francisco.',
      credit: 'Photo: Boyé Studio, public domain',
      facts: [
        ['Born', 'January 20, 1872, San Francisco'],
        ['Died', 'February 2, 1957, San Francisco'],
        ['Degrees', 'Civil engineering, UC Berkeley, 1894; École des Beaux-Arts, Paris, 1902'],
        ['First', 'Woman licensed architect in California, 1904'],
        ['Built', '~700 buildings'],
        ['Longest job', '[[hearst-castle|Hearst Castle]], 1919–1947'],
        ['Honor', 'AIA Gold Medal, 2014 — first woman, awarded 57 years after her death'],
      ],
    },
    sections: [
      {
        h: 'Firsts',
        ps: [
          'Morgan took a civil engineering degree at Berkeley in 1894 — the only woman in her class — then spent two years in Paris fighting for admission to the École des Beaux-Arts, which had never accepted a woman into its architecture section. She was admitted in 1898 and certified in 1902. Two years later she held California architecture license No. — well, the first one ever issued to a woman.',
        ],
      },
      {
        h: 'The practice',
        ps: [
          'Her San Francisco office ran for nearly half a century and produced YWCAs, churches, schools, hospitals, campus buildings, and the Asilomar conference grounds. After the 1906 earthquake she rebuilt the Fairmont Hotel when male competitors said it could not be saved; her reinforced concrete had a habit of staying up. She hired women, paid well, avoided the press, and kept no monuments to herself.',
        ],
      },
      {
        h: 'Twenty-eight years on the hill',
        ps: [
          'From 1919 to 1947 Morgan spent most weekends on [[william-randolph-hearst|Hearst]]’s hilltop: the Friday night train from San Francisco to San Luis Obispo, a car up the coast, a weekend of drawings, and the Monday train back to her other clients. She designed everything at [[hearst-castle|San Simeon]] from the towers to the [[the-hilltop-zoo|bear grottos]], managed the crews, tamed the shipping crates, and absorbed three decades of her client’s cheerful revisions — including rebuilding the Neptune Pool three times.',
          'The Hearst–Morgan correspondence, thousands of letters, reads less like artist-and-patron than like two obsessives who found each other. He proposed; she made it stand.',
        ],
      },
      {
        h: 'The quiet legacy',
        ps: [
          'Morgan gave almost no interviews and, at retirement, had most of her office records destroyed. "My buildings will be my legacy," she said. In 2014 the American Institute of Architects awarded her its Gold Medal — the first woman so honored, fifty-seven years after her death. The buildings, as promised, were still speaking.',
        ],
      },
    ],
    seealso: ['hearst-castle', 'william-randolph-hearst', 'san-simeon'],
    sources: [
      { label: 'Julia Morgan — Wikipedia', url: 'https://en.wikipedia.org/wiki/Julia_Morgan' },
      { label: 'Hearst Castle — Julia Morgan (official)', url: 'https://hearstcastle.org/history-behind-hearst-castle/historic-people/profiles/julia-morgan/' },
    ],
  },

  {
    slug: 'marion-davies',
    kicker: 'THE COMEDIENNE',
    title: 'Marion Davies',
    dek: 'Movie star, hostess of the Enchanted Hill, and the most libeled woman in American cinema. 1897–1961.',
    infobox: {
      img: 'marion.jpg',
      alt: 'Marion Davies in a wide-brimmed hat, 1920',
      cap: 'Davies in 1920, three years into stardom.',
      credit: 'Publicity photo, public domain',
      facts: [
        ['Born', 'Marion Cecilia Douras, January 3, 1897, Brooklyn'],
        ['Died', 'September 22, 1961, Hollywood'],
        ['Trade', 'Actress — ~46 films'],
        ['Best in', '*The Patsy* (1928), *Show People* (1928)'],
        ['Partner', '[[william-randolph-hearst|W. R. Hearst]], c. 1917–1951'],
        ['Post', 'Hostess of [[hearst-castle|Hearst Castle]]'],
      ],
    },
    sections: [
      {
        h: 'Follies to films',
        ps: [
          'Davies was a Brooklyn chorus girl in the Ziegfeld Follies when she met [[william-randolph-hearst|Hearst]], thirty-four years her senior. He built a film company, Cosmopolitan Productions, substantially around her, and his papers promoted her with a heaviness that did her no favors — the publicity always arrived before the performance could.',
        ],
      },
      {
        h: 'The comedienne problem',
        ps: [
          'Hearst wanted her in velvet costume dramas; she was, by nature, one of the best physical comediennes of the silent era. The proof survives in the two King Vidor comedies of 1928, *The Patsy* and *Show People*, in which Davies mugs, pratfalls, and does wicked impressions of her fellow stars. Critics then and film historians now agree on the injustice: the money kept casting her against the talent.',
        ],
      },
      {
        h: 'The hostess of the hill',
        ps: [
          'At [[hearst-castle|San Simeon]] Davies ran the human side of the enterprise — seating charts, party themes, costume balls, the smuggling of forbidden liquor past W.R.’s one-cocktail rule. Guests uniformly remembered her as the warm one. When the empire cracked in 1937 she sold her jewelry and handed Hearst a check for one million dollars. He took it, and it mattered.',
        ],
      },
      {
        h: 'Not Susan Alexander',
        ps: [
          'The cruelest thing [[citizen-kane|Citizen Kane]] did was to Davies: audiences read Susan Alexander — the talentless singer drinking alone in a castle, forced onstage by a tyrant — as her portrait. It was not. Davies had genuine gifts, genuine friends and a genuine, durable devotion to Hearst that lasted until his death. Orson Welles spent his later life saying exactly that, in print, in the foreword to her memoir *The Times We Had*. See [[rosebud|Rosebud]] for the other apology he owed her.',
        ],
      },
    ],
    seealso: ['william-randolph-hearst', 'hearst-castle', 'citizen-kane', 'rosebud'],
    sources: [
      { label: 'Marion Davies — Wikipedia', url: 'https://en.wikipedia.org/wiki/Marion_Davies' },
      { label: 'Hearst Castle — Marion Davies (official)', url: 'https://hearstcastle.org/history-behind-hearst-castle/historic-people/profiles/marion-davies/' },
    ],
  },

  {
    slug: 'citizen-kane',
    kicker: 'THE FILM',
    title: 'Citizen Kane',
    dek: 'A 25-year-old’s first movie about a press lord’s last word. RKO, 1941.',
    hatnote: 'This article, like most conversations since 1941, spoils the ending.',
    infobox: {
      img: 'kane-poster.jpg',
      alt: '1941 Citizen Kane theatrical poster, Style A',
      cap: 'The 1941 Style A one-sheet. Its copyright was never renewed; the poster, like the trailer, is public domain.',
      credit: 'RKO Radio Pictures, public domain',
      facts: [
        ['Premiere', 'May 1, 1941, Palace Theatre, New York'],
        ['Director / star', 'Orson Welles, age 25'],
        ['Screenplay', 'Herman J. Mankiewicz & Orson Welles'],
        ['Camera', 'Gregg Toland'],
        ['Score', 'Bernard Herrmann (his first film)'],
        ['Cost', 'about $840,000'],
        ['Oscars', '9 nominations, 1 win — Original Screenplay'],
        ['Subject, unofficially', '[[william-randolph-hearst|W. R. Hearst]]'],
      ],
    },
    sections: [
      {
        h: 'The contract',
        ps: [
          'In 1939 RKO signed the twenty-four-year-old Orson Welles — famous for panicking radio audiences and reinventing Broadway — to a deal no first-time director had ever gotten and few have gotten since: his own production, his own cast, and final cut. He and screenwriter Herman J. Mankiewicz chose as their subject the rise and hollowing of a newspaper titan named Charles Foster Kane.',
        ],
      },
      {
        h: 'Kane vs. Hearst',
        ps: [
          'Mankiewicz had been a guest at [[hearst-castle|San Simeon]] until his drinking got him quietly uninvited, and he wrote what he had seen: the private mountain, the [[the-hilltop-zoo|zoo]], the shy blonde mistress, the great man’s terror of being unloved. Kane is not Hearst — the film’s Kane dies alone, and Hearst never did — but the address was unmistakable.',
          'Hearst’s response was total. His papers refused all mention of the film and all RKO advertising; his columnists threatened studios with what else might get printed. MGM’s Louis B. Mayer, on behalf of the industry, offered RKO more than $800,000 — the film’s full cost — to destroy the negative. RKO declined, barely. Theater chains declined the film instead.',
        ],
        fig: { src: 'kane-mic.jpg', cap: 'The suspended microphone from the film’s trailer — Welles never appears on camera in it, only the apparatus. The trailer’s copyright, unlike the film’s, was never registered; these frames are public domain.', credit: 'RKO trailer frame, public domain' },
      },
      {
        h: 'Reception',
        ps: [
          'Reviews were extraordinary; box office was not. The film limped through a suppressed release, took nine Academy Award nominations, was booed at the ceremony, and won only Original Screenplay — the one Oscar Welles shared with Mankiewicz. RKO put the negative in the vault and moved on.',
        ],
      },
      {
        h: 'Resurrection',
        ps: [
          'Postwar French critics, 1950s television and a 1956 re-release dug it back up, and by 1962 *Sight & Sound*’s once-a-decade poll of critics named *Citizen Kane* the greatest film ever made. It held that seat for fifty years — five consecutive polls — until *Vertigo* unseated it in 2012. The deep-focus photography, the ceilings, the overlapping sound, the narrative told in contradictory testimonies: its inventions became the grammar. The sled became an industry. See [[rosebud|Rosebud]] and [[xanadu|Xanadu]].',
        ],
      },
    ],
    seealso: ['rosebud', 'xanadu', 'william-randolph-hearst', 'marion-davies', 'hearst-castle'],
    sources: [
      { label: 'Citizen Kane — Wikipedia', url: 'https://en.wikipedia.org/wiki/Citizen_Kane' },
      { label: 'The Battle Over Citizen Kane — PBS American Experience', url: 'https://www.pbs.org/wgbh/americanexperience/films/battle-over-citizen-kane/' },
    ],
  },

  {
    slug: 'rosebud',
    kicker: 'THE OBJECT',
    title: 'Rosebud',
    dek: 'One word, one sled, eighty-five years of arguing about what a life amounts to.',
    hatnote: 'Spoilers for a film released in 1941 follow immediately and without further warning.',
    infobox: {
      img: 'rosebud.jpg',
      alt: 'Engraved-style illustration of a small wooden sled alone in falling snow',
      cap: 'The sled, as this file imagines it. Illustration generated with ChatGPT for THE HEARST FILE.',
      credit: 'ChatGPT-generated illustration, 2026',
      facts: [
        ['Type', 'Child’s sled; also a dying word'],
        ['First heard', 'Opening scene, [[citizen-kane|Citizen Kane]]'],
        ['Explained', 'Final shot, to the audience only'],
        ['Surviving prop', 'Sold at auction, 1982, to Steven Spielberg — $60,500'],
      ],
    },
    sections: [
      {
        h: 'The word',
        ps: [
          'Charles Foster Kane dies in the first scene of [[citizen-kane|the film]], alone in [[xanadu|Xanadu]], dropping a snow globe and one word: "Rosebud." A newsreel outfit spends the entire picture interviewing everyone who knew him, trying to learn what it meant. They never do.',
        ],
      },
      {
        h: 'The reveal',
        ps: [
          'The audience does. In the final shot, workmen clearing the dead man’s warehoused possessions toss a cheap child’s sled into a furnace — the sled Kane was playing with the day he was taken from his mother. The camera finds the painted name as it burns. The fortune, the papers, the palace: the man had spent all of it trying to buy his way back to the last morning anyone loved him for free.',
        ],
      },
      {
        h: 'Whose word it was',
        ps: [
          'Welles called the device "dollar-book Freud" and always credited the word itself to co-writer Herman Mankiewicz. A far seamier theory of where Mankiewicz picked it up — circulated for decades by Gore Vidal, concerning [[william-randolph-hearst|Hearst]]’s private vocabulary for [[marion-davies|Marion Davies]] — is unverifiable, was denied by everyone positioned to know, and is exactly the kind of story a [[yellow-journalism|yellow newspaper]] would have loved. It stays in this footnote.',
        ],
      },
      {
        h: 'The sled afterlife',
        ps: [
          'The production made several balsa sleds to burn and at least three hardwood ones that survived. In 1982 one went to auction and was bought for $60,500 by Steven Spielberg, who called it a talisman of why anyone makes movies. It has since been exhibited, loaned, and argued over like a saint’s relic — which, for the American film industry, it is.',
        ],
      },
    ],
    seealso: ['citizen-kane', 'xanadu', 'marion-davies'],
    sources: [
      { label: 'Rosebud (Citizen Kane) — Wikipedia', url: 'https://en.wikipedia.org/wiki/Citizen_Kane#Rosebud' },
      { label: 'Spielberg buys Rosebud — NYT archive, June 10, 1982', url: 'https://www.nytimes.com/1982/06/10/movies/rosebud-sled-sold-for-60500.html' },
    ],
  },

  {
    slug: 'xanadu',
    kicker: 'THE FICTIONAL ESTATE',
    title: 'Xanadu',
    dek: 'The castle Citizen Kane built out of matte paintings, fog, and one real hill in California.',
    infobox: {
      img: 'xanadu.jpg',
      alt: 'Engraved-style illustration of a great iron gate before a dark castle with one lit window',
      cap: 'The gate and the single lit window, as this file imagines the film’s opening. Illustration generated with ChatGPT for THE HEARST FILE.',
      credit: 'ChatGPT-generated illustration, 2026',
      facts: [
        ['Type', 'Fictional estate'],
        ['Location', '"On the deserts of the Gulf Coast," per the film’s newsreel'],
        ['Owner', 'Charles Foster Kane'],
        ['Name from', 'Coleridge, *Kubla Khan* (1816)'],
        ['Model', '[[hearst-castle|Hearst Castle]], San Simeon'],
        ['Construction', 'Matte paintings, miniatures, fog'],
      ],
    },
    sections: [
      {
        h: 'The pleasure dome',
        ps: [
          '[[citizen-kane|Citizen Kane]] opens on a chain-link fence, then wrought iron, then a K-crowned gate, then — up through fog, on a black mountain — a single lit window. The newsreel that follows names the place Xanadu, after the summer palace where Coleridge’s Kubla Khan decreed his stately pleasure dome, and inventories it in the cadence of a real Hearst newsreel: the world’s largest private estate, its own mountain, and "the biggest private zoo since Noah."',
        ],
      },
      {
        h: 'Built from paintings',
        ps: [
          'Almost none of Xanadu was built. RKO’s budget was tight, so the palace exists as matte paintings, miniature models, borrowed jungle sets, stock footage and shadows — a few real staircases and one cavernous fireplace stitched into grandeur by Gregg Toland’s camera. The most famous house in American film is mostly air, which suits it.',
        ],
      },
      {
        h: 'San Simeon in a funhouse mirror',
        ps: [
          'Every particular is [[hearst-castle|San Simeon]] exaggerated: the private mountain, the crated statuary arriving faster than it can be uncrated, the [[the-hilltop-zoo|zoo]], the guests processed through in herds, the picnic convoys. What the mirror inverts is the light. The real hilltop was sunlit and loud with comedians; [[marion-davies|Marion Davies]]’ parties were famously fun. Xanadu is a mausoleum with a doorbell — the film needed the house to be what the man was afraid of, not what he built.',
        ],
      },
    ],
    seealso: ['citizen-kane', 'hearst-castle', 'rosebud', 'the-hilltop-zoo'],
    sources: [
      { label: 'Xanadu (Citizen Kane) — Wikipedia', url: 'https://en.wikipedia.org/wiki/Xanadu_(Citizen_Kane)' },
      { label: 'Kubla Khan — Poetry Foundation', url: 'https://www.poetryfoundation.org/poems/43991/kubla-khan' },
    ],
  },

  {
    slug: 'yellow-journalism',
    kicker: 'THE PRACTICE',
    title: 'Yellow journalism',
    dek: 'The 1890s circulation war that named an entire way of being wrong loudly.',
    infobox: {
      img: 'yellow-kids.jpg',
      alt: '1898 cartoon of Pulitzer and Hearst, both dressed as the Yellow Kid, pushing against a tower of wooden blocks spelling WAR',
      cap: 'Leon Barritt’s 1898 cartoon: Pulitzer and Hearst, each costumed as the Yellow Kid, playing at war.',
      credit: 'Vim magazine, 1898, public domain',
      facts: [
        ['Coined', 'New York City, mid-1890s'],
        ['Principals', '[[william-randolph-hearst|Hearst]]’s *Journal* vs. Pulitzer’s *World*'],
        ['Named for', 'The Yellow Kid, a comic both papers claimed'],
        ['Signature', 'Screaming heads, faint sourcing, righteous crusades'],
        ['Peak', 'Spanish–American War coverage, 1898'],
      ],
    },
    sections: [
      {
        h: 'The kid',
        ps: [
          'The name comes from a comic strip. R. F. Outcault’s bald, yellow-nightshirted street urchin was the most popular cartoon in Joseph Pulitzer’s *World* — until [[william-randolph-hearst|Hearst]] hired Outcault away. Pulitzer kept a rival artist drawing the same kid, both papers plastered the character on every wall in New York, and rival editors started calling the pair "the yellow kid journals." The insult stuck to the whole method.',
        ],
      },
      {
        h: 'The method',
        ps: [
          'The method was scale: one-cent price cuts, poached star writers, banner headlines wider than the news under them, stunt reporting, sob stories, comics, sports, and crusades tuned to circulation. Much of it was genuinely popular journalism — the yellow papers fought slumlords and utilities when respectable sheets would not. The problem was the throttle: when facts ran thin, volume substituted.',
        ],
      },
      {
        h: 'Remember the Maine',
        ps: [
          'The form’s monument is the run-up to the Spanish–American War. When the USS *Maine* exploded in Havana harbor in February 1898, the *Journal* and *World* assigned blame to Spain within days, on evidence of roughly none, in type sizes usually reserved for the end of the world. The most famous artifact — Hearst cabling illustrator Frederic Remington that if he furnished the pictures, Hearst would furnish the war — is almost certainly apocryphal, which is itself a fitting monument.',
        ],
      },
      {
        h: 'The long shadow',
        ps: [
          '"Yellow" outlived its papers as the permanent adjective for engagement-first news. The dynamics it named — distribution wars, borrowed characters, outrage as a growth channel, the megaphone mistaken for the message — did not retire in 1898; they just changed typefaces. Every feed now runs its own little *Journal*. This file is published from a [[hearst-castle|quieter kind of broadcast]], on purpose.',
        ],
      },
    ],
    seealso: ['william-randolph-hearst', 'citizen-kane'],
    sources: [
      { label: 'Yellow journalism — Wikipedia', url: 'https://en.wikipedia.org/wiki/Yellow_journalism' },
      { label: 'U.S. Office of the Historian — The Spanish-American War and yellow journalism', url: 'https://history.state.gov/milestones/1866-1898/yellow-journalism' },
    ],
  },

  {
    slug: 'the-hilltop-zoo',
    kicker: 'THE MENAGERIE',
    title: 'The hilltop zoo',
    dek: 'The largest private zoo on earth, dispersed in the Depression — except the zebras, who stayed.',
    infobox: {
      img: 'zebras.jpg',
      alt: 'Zebras grazing on golden California grassland with Hearst Castle visible on the ridge behind',
      cap: 'Descendants of the herd grazing below the castle, which is visible on the ridgeline.',
      credit: 'Photo: CC BY-SA 4.0, via Wikimedia Commons',
      facts: [
        ['Peak', 'late 1920s–1930s'],
        ['Claim', 'World’s largest private zoo'],
        ['Grounds', 'Enclosures on Orchard Hill; fenced range for the herds'],
        ['Residents', 'Lions, polar bears, an elephant, chimps, cheetahs, camels, kangaroos, zebras'],
        ['Rule', 'Animals had the right of way on the drive'],
        ['Today', 'A wild zebra herd along Highway 1'],
      ],
    },
    sections: [
      {
        h: 'Animal Hill',
        ps: [
          '[[william-randolph-hearst|Hearst]] wanted his guests’ five-mile drive up to [[hearst-castle|the house]] to pass through an Eden, so the lower slopes were fenced into range for camels, kangaroos, bison, llamas, sambar deer and zebras, while Orchard Hill held cages and grottos — lions, cheetahs, polar bears in the California sun, an elephant named Marianne. Signs on the road gave the animals the right of way, and guests learned that a limousine waits for an emu as long as the emu requires.',
        ],
      },
      {
        h: 'Dispersal',
        ps: [
          'The zoo was a fortune to feed, and when the empire’s finances cracked in 1937 it went the way of the art: sold and donated in lots to public zoos over the following years. The cages emptied; the grottos still stand along the tour road, occupied by nothing.',
        ],
      },
      {
        h: 'The zebras stayed',
        ps: [
          'The grazing herds were harder to round up, and nobody tried very hard with the zebras. Their descendants — a herd now counted in the dozens, over a hundred by some tallies — still graze the Hearst Ranch pastures along Highway 1, photographed daily by startled motorists between [[san-simeon|San Simeon]] and Cambria. They are the estate’s best joke: the one collection that never went to the warehouse, walking around loose.',
        ],
      },
    ],
    seealso: ['hearst-castle', 'san-simeon', 'xanadu'],
    sources: [
      { label: 'Hearst Castle — The Zoo (official)', url: 'https://hearstcastle.org/history-behind-hearst-castle/the-castle/zoo/' },
      { label: 'Hearst Ranch zebras — Wikipedia', url: 'https://en.wikipedia.org/wiki/Hearst_Castle#Animals' },
    ],
  },

  {
    slug: 'san-simeon',
    kicker: 'THE PLACE',
    title: 'San Simeon',
    dek: 'A whaling cove, a family cattle ranch, and the pier where Europe was unloaded one crate at a time.',
    infobox: {
      img: 'hero.jpg',
      alt: 'Engraved-style illustration of Hearst Castle on its hill above a sea of fog, zebras grazing below',
      cap: 'The Enchanted Hill above the fog, as this file imagines it. Illustration generated with ChatGPT for THE HEARST FILE.',
      credit: 'ChatGPT-generated illustration, 2026',
      facts: [
        ['Where', 'San Luis Obispo County, California — Highway 1'],
        ['First Hearst purchase', 'George Hearst, 1865'],
        ['Ranch at peak', '~250,000 acres'],
        ['Ranch today', '~82,000 acres, conservation easement since 2005'],
        ['Neighbors', 'Piedras Blancas elephant seal rookery; the [[the-hilltop-zoo|zebras]]'],
      ],
    },
    sections: [
      {
        h: 'The bay',
        ps: [
          'San Simeon Bay sheltered Portuguese shore-whaling crews in the 1860s, then a ranch landing with a general store — Sebastian’s, still standing — and a pier. It is the only good anchorage for miles on a coast that mostly says no to boats.',
        ],
      },
      {
        h: 'The ranch',
        ps: [
          'George Hearst, flush with mining money, began buying the surrounding ranchos in 1865 and folded them into a working cattle ranch that grew toward a quarter-million acres. His son’s childhood camping trips on its highest hill are the origin story of everything in this file: the boy liked the view, and sixty years later the boy could afford to act on it. See [[hearst-castle|Hearst Castle]].',
        ],
      },
      {
        h: 'The warehouses',
        ps: [
          'Through the 1920s the pier and the big corrugated warehouses beside it were the intake valve for [[william-randolph-hearst|Hearst]]’s collecting: crated ceilings, cloisters, marbles and armor landed by coastal steamer, logged, and hauled thirteen hundred feet up the hill — or not, in which case they simply stayed, warehoused art in a cow town. [[julia-morgan|Julia Morgan]] designed the warehouses too. Some crates were still unopened when the state took inventory.',
        ],
      },
      {
        h: 'Today',
        ps: [
          'The village serves the castle tours; the ranch, still owned by the Hearst Corporation, runs cattle under one of the largest conservation easements in California, signed in 2005, which keeps eighteen miles of coastline unbuilt. North up Highway 1, elephant seals pile on the beaches at Piedras Blancas. On the golden slopes east of the road, if the light is right, [[the-hilltop-zoo|zebras]].',
        ],
      },
    ],
    seealso: ['hearst-castle', 'the-hilltop-zoo', 'william-randolph-hearst', 'julia-morgan'],
    sources: [
      { label: 'San Simeon — Wikipedia', url: 'https://en.wikipedia.org/wiki/San_Simeon,_California' },
      { label: 'Hearst Ranch conservation easement — CA Rangeland Trust', url: 'https://rangelandtrust.org/hearst-ranch/' },
    ],
  },
];

// Image credits table for the index page footer.
export const credits = [
  ['hero.jpg, rosebud.jpg, xanadu.jpg, og.jpg', 'Illustrations generated with ChatGPT image generation for THE HEARST FILE, 2026. Engraved-halftone style.'],
  ['casa-grande.jpg, neptune.jpg, refectory.jpg, roman-pool.jpg', 'Photographs by Daderot, released CC0, via Wikimedia Commons.'],
  ['wrh.jpg', 'Harris & Ewing portrait of W. R. Hearst, public domain, via Library of Congress.'],
  ['julia-morgan.jpg', 'Boyé Studio, San Francisco, public domain.'],
  ['marion.jpg', 'Publicity photograph, 1920, public domain.'],
  ['kane-poster.jpg, kane-mic.jpg', 'RKO Radio Pictures, 1941 — copyrights not renewed (poster) / not registered (trailer); public domain.'],
  ['yellow-kids.jpg', 'Leon Barritt cartoon, Vim magazine, 1898, public domain.'],
  ['zebras.jpg', '"Zebras below Hearst Castle," CC BY-SA 4.0, via Wikimedia Commons.'],
];
