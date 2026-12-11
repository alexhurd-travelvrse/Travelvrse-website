/**
 * AUTO-GENERATED from data/cas-audit-*.json via scripts/sync-cas-snapshots.mjs
 * Real 4-pillar Cultural Attention Score (CAS) snapshots across all 6 London neighbourhoods.
 * Zero Spotify analytics, zero Reddit.
 */

export const ATMOSVIBE_CAS_SNAPSHOTS = {
  "richmond": {
    "auditDate": "2026-12-10",
    "taxonomyVersion": "1.0.0",
    "destination": {
      "id": "richmond",
      "name": "Richmond, London",
      "postcode": "TW9"
    },
    "weightsApplied": {
      "search": 0.3,
      "gemini": 0.3,
      "editorial": 0.2,
      "social": 0.2
    },
    "layersStatus": {
      "googleSuggestUkCount": 65,
      "gscRowsCount": 0,
      "geminiGroundedRan": true,
      "editorialRssMatches": 81,
      "socialPulseRan": true
    },
    "topCitations": [
      {
        "domain": "lamplitlondon.com",
        "count": 3
      },
      {
        "domain": "whatsoninrichmond.com",
        "count": 2
      },
      {
        "domain": "visitrichmond.co.uk",
        "count": 2
      },
      {
        "domain": "themirrorcafe.co.uk",
        "count": 2
      },
      {
        "domain": "nationaltrust.org.uk",
        "count": 1
      },
      {
        "domain": "myrichmond.london",
        "count": 1
      },
      {
        "domain": "candaceabroad.com",
        "count": 1
      },
      {
        "domain": "luxuriate.life",
        "count": 1
      },
      {
        "domain": "lizearlewellbeing.com",
        "count": 1
      },
      {
        "domain": "myboutiquehotel.com",
        "count": 1
      }
    ],
    "accommodationAudit": {
      "auditedAt": "2026-12-11",
      "methodology": "equal_seed_5v5_search_breadth_plus_unified_rss_share",
      "equalSeedSearch": {
        "seedsPerSide": 5,
        "experienceQueryCount": 40,
        "stayQueryCount": 21,
        "experienceSharePct": 66,
        "staySharePct": 34,
        "sampleExperienceQueries": [
          "richmond london things to do",
          "richmond london things to see",
          "richmond park london things to do",
          "richmond hill london things to do",
          "things to do near richmond london"
        ],
        "sampleStayQueries": [
          "richmond london hotels",
          "richmond london hotels with parking",
          "richmond london accommodation",
          "richmond london best hotels",
          "richmond london uk hotels"
        ]
      },
      "unifiedEditorial": {
        "totalArticlesSampled": 60,
        "experienceMatches": 35,
        "stayMatches": 0,
        "experienceSharePct": 100,
        "staySharePct": 0
      },
      "totalUkStayFormatQueries": 44,
      "hotelsSharePct": 25,
      "altStaySharePct": 36,
      "formats": [
        {
          "id": "airbnb_aparthotels",
          "label": "Airbnb & Aparthotels",
          "shortLabel": "Airbnb / Apt",
          "color": "#fb7185",
          "ukQueryCount": 12,
          "editorialCount": 5,
          "sampleQueries": [
            "airbnb richmond london",
            "airbnb richmond park london",
            "cheap airbnb richmond london",
            "airbnb richmond hill london",
            "best airbnb richmond london",
            "london airbnb rules"
          ],
          "sampleHeadlines": [
            "Heading To London On A Shoestring? Here's Our Top Cheap Airbnb Picks - The Urban List",
            "The 'Ted Lasso' Pub Is Hitting Airbnb If You Believe You Deserve an AFC Richmond-Themed London Stay - Concrete Playground",
            "Give Mae the evening off and spend the night at Ted Lasso’s favourite pub - Airbnb Newsroom"
          ],
          "sharePct": 27
        },
        {
          "id": "hotels_boutique",
          "label": "Hotels & Boutique Stays",
          "shortLabel": "Hotels",
          "color": "#38bdf8",
          "ukQueryCount": 11,
          "editorialCount": 38,
          "sampleQueries": [
            "richmond london hotels",
            "richmond london hotels with parking",
            "richmond london accommodation",
            "richmond london best hotels",
            "richmond london uk hotels",
            "richmond hill london hotels"
          ],
          "sampleHeadlines": [
            "16 of the coolest hotels in London - The Times",
            "Hotel Indigo Kingston: new base for London business trips - Travelling for Business",
            "Richmond Harbour Hotel, London review - CN Traveller"
          ],
          "sharePct": 25
        },
        {
          "id": "spa_resort",
          "label": "Spa & Resort Stays",
          "shortLabel": "Spa / Resort",
          "color": "#34d399",
          "ukQueryCount": 9,
          "editorialCount": 2,
          "sampleQueries": [
            "spa hotel richmond london",
            "luxury hotel richmond london",
            "spa hotels near richmond london",
            "richmond harbour hotel & spa richmond london england",
            "harbour hotel and spa richmond london",
            "hotel richmond london"
          ],
          "sampleHeadlines": [
            "Bingham Riverhouse, Richmond: A luxury countryside retreat without leaving London - London Evening Standard",
            "IHG Hotels & Resorts expands UK&I Luxury & Lifestyle portfolio with signing of Hotel Indigo London – Kingston - WebWire"
          ],
          "sharePct": 20
        },
        {
          "id": "bnb_inns",
          "label": "B&Bs & Pubs with Rooms",
          "shortLabel": "B&Bs / Inns",
          "color": "#fbbf24",
          "ukQueryCount": 8,
          "editorialCount": 1,
          "sampleQueries": [
            "bed and breakfast richmond london",
            "bed and breakfast richmond london uk",
            "pubs with rooms richmond london",
            "pub accommodation richmond london",
            "pub restaurants london",
            "pub near bank station london"
          ],
          "sampleHeadlines": [
            "A winner’s Q&A: Fiona Thompson, Principal, Richmond International - Hotel Designs"
          ],
          "sharePct": 18
        },
        {
          "id": "hostels_budget",
          "label": "Hostels & Budget Stays",
          "shortLabel": "Hostels / Budget",
          "color": "#a78bfa",
          "ukQueryCount": 4,
          "editorialCount": 1,
          "sampleQueries": [
            "hostel richmond london",
            "cheap hotels richmond london",
            "cheap accommodation richmond london",
            "budget hotels richmond london"
          ],
          "sampleHeadlines": [
            "The best budget hotels in London for 2023 - The Telegraph"
          ],
          "sharePct": 9
        }
      ],
      "proximityQueries": [
        {
          "seed": "hotels near richmond park",
          "suggestions": [
            "hotels near richmond park",
            "hotels near richmond park london",
            "hotels near richmond park london uk",
            "accommodation near richmond park",
            "spa hotel near richmond park"
          ]
        },
        {
          "seed": "hotels near kew gardens",
          "suggestions": [
            "hotels near kew gardens",
            "hotels near kew gardens london",
            "hotels near kew gardens with parking",
            "hotels near kew gardens tube station",
            "hotels near kew gardens uk"
          ]
        },
        {
          "seed": "hotels near richmond station",
          "suggestions": [
            "hotels near richmond station",
            "hotels near richmond station london",
            "accommodation near richmond station",
            "hotels near richmond train station",
            "hotels near richmond tube station"
          ]
        }
      ],
      "vibePositioning": {
        "top5ActiveVibesAvg": 67,
        "stayLedVibesAvg": 20,
        "gapPts": 47
      }
    },
    "rankedTags": [
      {
        "tagId": "parks_green_spaces",
        "label": "Parks & Green Spaces",
        "type": "core",
        "category": "nature_water",
        "casScore": 99,
        "breakdown": {
          "search": 100,
          "gemini": 95,
          "editorial": 100,
          "social": 100
        },
        "sourcePattern": {
          "id": "consensus",
          "label": "Multi-Channel Consensus"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "richmond london walks"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond london walking tour"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond london circular walk"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond london river walk"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond park london walk"
          }
        ]
      },
      {
        "tagId": "food_drink_finds",
        "label": "Food & Drink Finds",
        "type": "core",
        "category": "food_drink",
        "casScore": 83,
        "breakdown": {
          "search": 100,
          "gemini": 100,
          "editorial": 13,
          "social": 100
        },
        "sourcePattern": {
          "id": "consensus",
          "label": "Multi-Channel Consensus"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "richmond london restaurants"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond london best restaurants"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond london best pubs"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond london best food"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond london restaurants river"
          }
        ]
      },
      {
        "tagId": "seasonal_walks_views",
        "label": "Seasonal Walks & Views",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 56,
        "breakdown": {
          "search": 75,
          "gemini": 52,
          "editorial": 5,
          "social": 83
        },
        "sourcePattern": {
          "id": "search_led",
          "label": "Search-Led Demand"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "richmond london christmas market 2026"
          },
          {
            "source": "google_suggest_uk",
            "text": "things to do in richmond london at christmas"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond london christmas market"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond london christmas lights"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond london christmas market 2025"
          }
        ]
      },
      {
        "tagId": "great_coffee",
        "label": "Great Coffee",
        "type": "core",
        "category": "food_drink",
        "casScore": 51,
        "breakdown": {
          "search": 33,
          "gemini": 80,
          "editorial": 2,
          "social": 83
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "richmond london cafes"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond london coffee shops"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond park london cafe"
          },
          {
            "source": "gemini_answer",
            "text": "What is vibing in Richmond, London right now in December... [cafe]"
          },
          {
            "source": "gemini_search_query",
            "text": "new restaurants cafes Richmond London 2026"
          }
        ]
      },
      {
        "tagId": "viral_spots_hidden_gems",
        "label": "Viral Spots & Hidden Gems",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 46,
        "breakdown": {
          "search": 17,
          "gemini": 59,
          "editorial": 15,
          "social": 100
        },
        "sourcePattern": {
          "id": "social_hype",
          "label": "Social-Led Hype"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "richmond london ted lasso"
          },
          {
            "source": "google_suggest_uk",
            "text": "things to do in richmond london ted lasso"
          },
          {
            "source": "gemini_answer",
            "text": "What is vibing in Richmond, London right now in December... [paved court, crowd]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I experience Richmond, London without getting stu... [ted lasso, paved court, crowd]"
          },
          {
            "source": "gemini_search_query",
            "text": "Richmond London avoid crowds Ted Lasso spots alternative"
          }
        ]
      },
      {
        "tagId": "waterfront_riverside",
        "label": "Waterfront & Riverside",
        "type": "core",
        "category": "nature_water",
        "casScore": 44,
        "breakdown": {
          "search": 0,
          "gemini": 78,
          "editorial": 2,
          "social": 100
        },
        "sourcePattern": {
          "id": "social_hype",
          "label": "Social-Led Hype"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Richmond, London right now in December... [riverside, riverside walks]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Richmond, London for a quiet bout... [riverside, towpath]"
          },
          {
            "source": "gemini_search_query",
            "text": "best boutique hotels Richmond London riverside wellness"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best new restaurants, independent cafes, an... [riverside, richmond bridge]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I experience Richmond, London without getting stu... [riverside, towpath, white cross]"
          }
        ]
      },
      {
        "tagId": "festivals_local_markets",
        "label": "Festivals & Local Markets",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 43,
        "breakdown": {
          "search": 83,
          "gemini": 12,
          "editorial": 5,
          "social": 67
        },
        "sourcePattern": {
          "id": "geo_gap",
          "label": "Search Demand / AI Gap"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "richmond london christmas market 2026"
          },
          {
            "source": "google_suggest_uk",
            "text": "supermarkets in richmond london"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond london food market"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond london christmas market"
          },
          {
            "source": "google_suggest_uk",
            "text": "richmond london christmas market 2025"
          }
        ]
      },
      {
        "tagId": "indie_shops",
        "label": "Indie Shops",
        "type": "core",
        "category": "makers_retail",
        "casScore": 39,
        "breakdown": {
          "search": 0,
          "gemini": 72,
          "editorial": 2,
          "social": 83
        },
        "sourcePattern": {
          "id": "social_hype",
          "label": "Social-Led Hype"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Richmond, London right now in December... [independent, paved court, brewers lane]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best new restaurants, independent cafes, an... [independent, brewers lane]"
          },
          {
            "source": "gemini_search_query",
            "text": "new independent cafes Richmond London food spots"
          },
          {
            "source": "gemini_answer",
            "text": "How do I experience Richmond, London without getting stu... [independent, paved court, bookshop]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter walks, parks, and hidden gems i... [independent, paved court, bookshop]"
          }
        ]
      },
      {
        "tagId": "art_culture",
        "label": "Art & Culture",
        "type": "core",
        "category": "culture_art",
        "casScore": 31,
        "breakdown": {
          "search": 0,
          "gemini": 55,
          "editorial": 5,
          "social": 67
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Richmond, London right now in December... [theatre, richmond theatre, ham house]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best new restaurants, independent cafes, an... [historic]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I experience Richmond, London without getting stu... [ham house, historic]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter walks, parks, and hidden gems i... [ham house, historic, turner]"
          },
          {
            "source": "Google News UK (Richmond Dining & Openings)",
            "text": "First look inside London Museum and its treasures - including signs from lost icons - Richmond &amp; Twickenham Times"
          }
        ]
      },
      {
        "tagId": "hidden_courtyards",
        "label": "Hidden Courtyards",
        "type": "core",
        "category": "makers_retail",
        "casScore": 25,
        "breakdown": {
          "search": 0,
          "gemini": 60,
          "editorial": 0,
          "social": 33
        },
        "sourcePattern": {
          "id": "ai_curated",
          "label": "AI & Editorial Led"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Richmond, London right now in December... [paved court, brewers lane]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best new restaurants, independent cafes, an... [brewers lane]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I experience Richmond, London without getting stu... [alley, paved court, off the beaten path]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter walks, parks, and hidden gems i... [hidden gem, secret garden, alley]"
          },
          {
            "source": "gemini_search_query",
            "text": "hidden gems richmond london tw9 winter"
          }
        ]
      },
      {
        "tagId": "quiet_escapes",
        "label": "Quiet Escapes",
        "type": "core",
        "category": "stay_sanctuary",
        "casScore": 24,
        "breakdown": {
          "search": 0,
          "gemini": 55,
          "editorial": 3,
          "social": 33
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Richmond, London for a quiet bout... [peaceful, escape, calm]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best new restaurants, independent cafes, an... [escape]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I experience Richmond, London without getting stu... [peaceful, escape, tranquil]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter walks, parks, and hidden gems i... [peaceful, escape]"
          },
          {
            "source": "Google News UK (Richmond Dining & Openings)",
            "text": "5 Must‑See Experiences in Richmond, England: London’s Most Charming Village Escape - Stories From Hilton"
          }
        ]
      },
      {
        "tagId": "new_noteworthy",
        "label": "New & Noteworthy",
        "type": "pulse",
        "category": "food_drink",
        "casScore": 16,
        "breakdown": {
          "search": 0,
          "gemini": 38,
          "editorial": 5,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_search_query",
            "text": "new restaurants cafes Richmond London 2026"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best new restaurants, independent cafes, an... [new opening, new restaurant, tower house]"
          },
          {
            "source": "gemini_search_query",
            "text": "best new restaurants Richmond London 2025 2026"
          },
          {
            "source": "Google News UK (Richmond Dining & Openings)",
            "text": "Tower House, Richmond Restaurant Review: A beauty of a Mediterranean-inspired restaurant by the Thames - Time Out Worldwide"
          },
          {
            "source": "Google News UK (Richmond Dining & Openings)",
            "text": "The team behind Notting Hill's Gold set their sights on Richmond with Tower house - Hot Dinners"
          }
        ]
      },
      {
        "tagId": "design_led_hotels",
        "label": "Design-Led Hotels",
        "type": "core",
        "category": "stay_sanctuary",
        "casScore": 15,
        "breakdown": {
          "search": 17,
          "gemini": 33,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "richmond london best hotels"
          },
          {
            "source": "google_suggest_uk",
            "text": "where to stay in richmond london"
          },
          {
            "source": "gemini_answer",
            "text": "What is vibing in Richmond, London right now in December... [bingham riverhouse]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Richmond, London for a quiet bout... [bingham riverhouse, harbour hotel]"
          },
          {
            "source": "gemini_search_query",
            "text": "quiet boutique hotel Richmond upon Thames"
          }
        ]
      },
      {
        "tagId": "whats_on_art_exhibitions",
        "label": "What's On: Art & Exhibitions",
        "type": "pulse",
        "category": "culture_art",
        "casScore": 15,
        "breakdown": {
          "search": 8,
          "gemini": 28,
          "editorial": 2,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "richmond london christmas events"
          },
          {
            "source": "gemini_answer",
            "text": "What is vibing in Richmond, London right now in December... [panto, jack and the beanstalk, event]"
          },
          {
            "source": "gemini_search_query",
            "text": "Richmond London events December 2026"
          },
          {
            "source": "gemini_search_query",
            "text": "Richmond upon Thames Christmas events 2026"
          },
          {
            "source": "Google News UK (Richmond Events & Kew)",
            "text": "Ronald Moody: Sculpting Life opens at Orleans House Gallery this October - London Borough of Richmond upon Thames"
          }
        ]
      },
      {
        "tagId": "wellness_reset",
        "label": "Wellness & Reset",
        "type": "core",
        "category": "wellness_restore",
        "casScore": 14,
        "breakdown": {
          "search": 0,
          "gemini": 35,
          "editorial": 2,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Richmond, London for a quiet bout... [spa, wellness, sauna]"
          },
          {
            "source": "gemini_search_query",
            "text": "best boutique hotels Richmond London riverside wellness"
          },
          {
            "source": "gemini_answer",
            "text": "How do I experience Richmond, London without getting stu... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter walks, parks, and hidden gems i... [spa]"
          },
          {
            "source": "Google News UK (Richmond Dining & Openings)",
            "text": "Richmond Council exploring possibility of opening electric outdoor saunas to generate income - My London"
          }
        ]
      },
      {
        "tagId": "slow_mornings",
        "label": "Slow Mornings",
        "type": "core",
        "category": "atmosphere_rhythm",
        "casScore": 12,
        "breakdown": {
          "search": 0,
          "gemini": 18,
          "editorial": 0,
          "social": 33
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Richmond, London right now in December... [breakfast]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Richmond, London for a quiet bout... [morning walk]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best new restaurants, independent cafes, an... [breakfast]"
          },
          {
            "source": "social_pulse",
            "text": "[brunch]"
          },
          {
            "source": "social_pulse",
            "text": "[brunch]"
          }
        ]
      },
      {
        "tagId": "street_art_urban_culture",
        "label": "Street Art & Urban Culture",
        "type": "core",
        "category": "culture_art",
        "casScore": 2,
        "breakdown": {
          "search": 0,
          "gemini": 6,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Richmond, London right now in December... [skate]"
          }
        ]
      },
      {
        "tagId": "popups_supper_clubs",
        "label": "Pop-Ups & Supper Clubs",
        "type": "pulse",
        "category": "after_dark_social",
        "casScore": 2,
        "breakdown": {
          "search": 0,
          "gemini": 6,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Richmond, London right now in December... [pop-up]"
          }
        ]
      },
      {
        "tagId": "rooftop_sunset_views",
        "label": "Rooftop & Sunset Views",
        "type": "core",
        "category": "after_dark_social",
        "casScore": 0,
        "breakdown": {
          "search": 0,
          "gemini": 0,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": []
      },
      {
        "tagId": "late_night_music",
        "label": "Late-Night Music",
        "type": "core",
        "category": "after_dark_social",
        "casScore": 0,
        "breakdown": {
          "search": 0,
          "gemini": 0,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": []
      }
    ]
  },
  "south-bank": {
    "auditDate": "2026-12-10",
    "taxonomyVersion": "1.0.0",
    "destination": {
      "id": "south-bank",
      "name": "South Bank, London",
      "postcode": "SE1"
    },
    "weightsApplied": {
      "search": 0.3,
      "gemini": 0.3,
      "editorial": 0.2,
      "social": 0.2
    },
    "layersStatus": {
      "googleSuggestUkCount": 57,
      "gscRowsCount": 0,
      "geminiGroundedRan": true,
      "editorialRssMatches": 98,
      "socialPulseRan": true
    },
    "topCitations": [
      {
        "domain": "southbank.london",
        "count": 7
      },
      {
        "domain": "southbankcentre.co.uk",
        "count": 4
      },
      {
        "domain": "timeout.com",
        "count": 4
      },
      {
        "domain": "travelvrse.com",
        "count": 2
      },
      {
        "domain": "substack.com",
        "count": 2
      },
      {
        "domain": "gosouthbank.com",
        "count": 2
      },
      {
        "domain": "differentville.com",
        "count": 2
      },
      {
        "domain": "youtube.com",
        "count": 1
      },
      {
        "domain": "visitlondon.com",
        "count": 1
      },
      {
        "domain": "myboutiquehotel.com",
        "count": 1
      }
    ],
    "accommodationAudit": {
      "auditedAt": "2026-12-11",
      "methodology": "equal_seed_5v5_search_breadth_plus_unified_rss_share",
      "equalSeedSearch": {
        "seedsPerSide": 5,
        "experienceQueryCount": 36,
        "stayQueryCount": 17,
        "experienceSharePct": 68,
        "staySharePct": 32,
        "sampleExperienceQueries": [
          "south bank london things to do",
          "south bank london things to do this weekend",
          "south bank london what to see",
          "free things to do south bank london",
          "free things to do south bank london for families"
        ],
        "sampleStayQueries": [
          "south bank london hotels",
          "south bank london hotels cheap",
          "south bank london accommodation",
          "best south bank london hotels",
          "south bank london student accommodation"
        ]
      },
      "unifiedEditorial": {
        "totalArticlesSampled": 60,
        "experienceMatches": 26,
        "stayMatches": 10,
        "experienceSharePct": 72,
        "staySharePct": 28
      },
      "totalUkStayFormatQueries": 28,
      "hotelsSharePct": 46,
      "altStaySharePct": 22,
      "formats": [
        {
          "id": "hotels_boutique",
          "label": "Hotels & Boutique Stays",
          "shortLabel": "Hotels",
          "color": "#38bdf8",
          "ukQueryCount": 13,
          "editorialCount": 41,
          "sampleQueries": [
            "south bank london hotels",
            "south bank london hotels cheap",
            "south bank london accommodation",
            "best south bank london hotels",
            "south bank london student accommodation",
            "britannia south bank london accommodation"
          ],
          "sampleHeadlines": [
            "HOTEL REVIEW: Hilton London Bankside – One of London’s Better Hiltons? With a Stay in the Moomin Suite - Turning Left For Less -",
            "Bankside Hotel, Autograph Collection – Hotel Review - The Luxury Editor",
            "Hotel Review: Hilton London Bankside, Bankside in London - Luxury Lifestyle Magazine"
          ],
          "sharePct": 46
        },
        {
          "id": "spa_resort",
          "label": "Spa & Resort Stays",
          "shortLabel": "Spa / Resort",
          "color": "#34d399",
          "ukQueryCount": 7,
          "editorialCount": 0,
          "sampleQueries": [
            "hotel south bank london",
            "marriott hotel south bank london",
            "hilton hotel south bank london",
            "mercure hotel south bank london",
            "bankside hotel south bank london",
            "cheap hotel south bank london"
          ],
          "sampleHeadlines": [],
          "sharePct": 25
        },
        {
          "id": "airbnb_aparthotels",
          "label": "Airbnb & Aparthotels",
          "shortLabel": "Airbnb / Apt",
          "color": "#fb7185",
          "ukQueryCount": 3,
          "editorialCount": 1,
          "sampleQueries": [
            "airbnb south bank london",
            "apartments south bank london",
            "serviced apartments southbank london"
          ],
          "sampleHeadlines": [
            "The best aparthotels in London - The Telegraph"
          ],
          "sharePct": 11
        },
        {
          "id": "hostels_budget",
          "label": "Hostels & Budget Stays",
          "shortLabel": "Hostels / Budget",
          "color": "#a78bfa",
          "ukQueryCount": 3,
          "editorialCount": 0,
          "sampleQueries": [
            "cheap hotels south bank london",
            "hotels south bank london",
            "hotels south bank london england"
          ],
          "sampleHeadlines": [],
          "sharePct": 11
        },
        {
          "id": "bnb_inns",
          "label": "B&Bs & Pubs with Rooms",
          "shortLabel": "B&Bs / Inns",
          "color": "#fbbf24",
          "ukQueryCount": 2,
          "editorialCount": 0,
          "sampleQueries": [
            "air b and b south bank london",
            "is south bank london safe"
          ],
          "sampleHeadlines": [],
          "sharePct": 7
        }
      ],
      "proximityQueries": [
        {
          "seed": "hotels near tate modern",
          "suggestions": [
            "hotels near tate modern",
            "hotels near tate modern london",
            "accommodation near tate modern",
            "hotels near tate gallery london",
            "hotels near tate gallery"
          ]
        },
        {
          "seed": "hotels near waterloo station",
          "suggestions": [
            "hotels near waterloo station",
            "hotels near waterloo station london",
            "hotels near waterloo station uk",
            "hotels around waterloo station",
            "hotels at waterloo station"
          ]
        },
        {
          "seed": "hotels near london eye",
          "suggestions": [
            "hotels near london eye",
            "hotels near london eye and big ben",
            "hotels near london eye cheap",
            "hotels near london eye with balcony",
            "hotels near london eye premier inn"
          ]
        }
      ],
      "vibePositioning": {
        "top5ActiveVibesAvg": 61,
        "stayLedVibesAvg": 10,
        "gapPts": 51
      }
    },
    "rankedTags": [
      {
        "tagId": "food_drink_finds",
        "label": "Food & Drink Finds",
        "type": "core",
        "category": "food_drink",
        "casScore": 78,
        "breakdown": {
          "search": 67,
          "gemini": 93,
          "editorial": 100,
          "social": 50
        },
        "sourcePattern": {
          "id": "consensus",
          "label": "Multi-Channel Consensus"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "south bank london restaurants"
          },
          {
            "source": "google_suggest_uk",
            "text": "south bank london food"
          },
          {
            "source": "google_suggest_uk",
            "text": "south bank london food market"
          },
          {
            "source": "google_suggest_uk",
            "text": "south bank restaurants london with a view"
          },
          {
            "source": "google_suggest_uk",
            "text": "south bank london best restaurants"
          }
        ]
      },
      {
        "tagId": "festivals_local_markets",
        "label": "Festivals & Local Markets",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 68,
        "breakdown": {
          "search": 100,
          "gemini": 56,
          "editorial": 74,
          "social": 33
        },
        "sourcePattern": {
          "id": "search_led",
          "label": "Search-Led Demand"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "south bank london christmas market"
          },
          {
            "source": "google_suggest_uk",
            "text": "south bank london market"
          },
          {
            "source": "google_suggest_uk",
            "text": "south bank london christmas market 2026"
          },
          {
            "source": "google_suggest_uk",
            "text": "london south bank christmas market 2025"
          },
          {
            "source": "google_suggest_uk",
            "text": "london south bank christmas market 2024"
          }
        ]
      },
      {
        "tagId": "seasonal_walks_views",
        "label": "Seasonal Walks & Views",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 66,
        "breakdown": {
          "search": 94,
          "gemini": 54,
          "editorial": 58,
          "social": 50
        },
        "sourcePattern": {
          "id": "search_led",
          "label": "Search-Led Demand"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "south bank london christmas market"
          },
          {
            "source": "google_suggest_uk",
            "text": "south bank london christmas"
          },
          {
            "source": "google_suggest_uk",
            "text": "south bank london christmas market 2026"
          },
          {
            "source": "google_suggest_uk",
            "text": "south bank london christmas lights"
          },
          {
            "source": "google_suggest_uk",
            "text": "london south bank christmas market 2025"
          }
        ]
      },
      {
        "tagId": "art_culture",
        "label": "Art & Culture",
        "type": "core",
        "category": "culture_art",
        "casScore": 54,
        "breakdown": {
          "search": 0,
          "gemini": 100,
          "editorial": 37,
          "social": 83
        },
        "sourcePattern": {
          "id": "social_hype",
          "label": "Social-Led Hype"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing on London South Bank (SE1) right now in D... [gallery, theatre, architecture]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay on London South Bank or Bankside for... [gallery, architecture, contemporary art]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best independent restaurants, cafes, roofto... [theatre]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy South Bank London without getting stuck i... [theatre, architecture]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter walks, art exhibitions and even... [gallery, theatre, historic]"
          }
        ]
      },
      {
        "tagId": "hidden_gems",
        "label": "Hidden Gems",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 40,
        "breakdown": {
          "search": 0,
          "gemini": 67,
          "editorial": 0,
          "social": 100
        },
        "sourcePattern": {
          "id": "social_hype",
          "label": "Social-Led Hype"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing on London South Bank (SE1) right now in D... [crowd]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay on London South Bank or Bankside for... [crowd]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best independent restaurants, cafes, roofto... [hidden gem, hidden gems]"
          },
          {
            "source": "gemini_search_query",
            "text": "hidden gems cafes rooftop bars South Bank London 2025 2026"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy South Bank London without getting stuck i... [crowd]"
          }
        ]
      },
      {
        "tagId": "parks_green_spaces",
        "label": "Parks & Green Spaces",
        "type": "core",
        "category": "nature_water",
        "casScore": 39,
        "breakdown": {
          "search": 11,
          "gemini": 71,
          "editorial": 21,
          "social": 50
        },
        "sourcePattern": {
          "id": "ai_curated",
          "label": "AI & Editorial Led"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "south bank london skatepark"
          },
          {
            "source": "google_suggest_uk",
            "text": "southbank centre winter market the queen's walk london"
          },
          {
            "source": "gemini_answer",
            "text": "What is vibing on London South Bank (SE1) right now in D... [park, walk]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay on London South Bank or Bankside for... [walk]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best independent restaurants, cafes, roofto... [walk]"
          }
        ]
      },
      {
        "tagId": "indie_shops",
        "label": "Indie Shops",
        "type": "core",
        "category": "makers_retail",
        "casScore": 36,
        "breakdown": {
          "search": 0,
          "gemini": 65,
          "editorial": 0,
          "social": 83
        },
        "sourcePattern": {
          "id": "social_hype",
          "label": "Social-Led Hype"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing on London South Bank (SE1) right now in D... [independent, makers, local makers]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay on London South Bank or Bankside for... [makers]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best independent restaurants, cafes, roofto... [independent]"
          },
          {
            "source": "gemini_search_query",
            "text": "best independent restaurants South Bank London"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy South Bank London without getting stuck i... [independent]"
          }
        ]
      },
      {
        "tagId": "great_coffee",
        "label": "Great Coffee",
        "type": "core",
        "category": "food_drink",
        "casScore": 28,
        "breakdown": {
          "search": 6,
          "gemini": 41,
          "editorial": 21,
          "social": 50
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "bankside cafe london"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best independent restaurants, cafes, roofto... [coffee, cafe, cafes]"
          },
          {
            "source": "gemini_search_query",
            "text": "hidden gems cafes rooftop bars South Bank London 2025 2026"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy South Bank London without getting stuck i... [coffee]"
          },
          {
            "source": "Google News UK (South Bank Dining & Hotels)",
            "text": "The South Bank Cafe Guide: The Best Coffee Shops on the South Bank - London x London"
          }
        ]
      },
      {
        "tagId": "waterfront_riverside",
        "label": "Waterfront & Riverside",
        "type": "core",
        "category": "nature_water",
        "casScore": 25,
        "breakdown": {
          "search": 0,
          "gemini": 29,
          "editorial": 32,
          "social": 50
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing on London South Bank (SE1) right now in D... [riverside]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best independent restaurants, cafes, roofto... [riverside]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter walks, art exhibitions and even... [riverside, river thames]"
          },
          {
            "source": "Google News UK (South Bank Winter & Culture)",
            "text": "Gordon Ramsay launches riverside restaurant at Sea Containers on London’s South Bank - The Upcoming"
          },
          {
            "source": "Google News UK (South Bank Winter & Culture)",
            "text": "A walk to the Southbank Centre: London’s cultural riverside - Bachtrack"
          }
        ]
      },
      {
        "tagId": "whats_on_art_exhibitions",
        "label": "What's On: Art & Exhibitions",
        "type": "pulse",
        "category": "culture_art",
        "casScore": 24,
        "breakdown": {
          "search": 6,
          "gemini": 45,
          "editorial": 42,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "south bank london events"
          },
          {
            "source": "gemini_answer",
            "text": "What is vibing on London South Bank (SE1) right now in D... [exhibition]"
          },
          {
            "source": "gemini_search_query",
            "text": "South Bank London December 2026 events winter market exhibition"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter walks, art exhibitions and even... [exhibition]"
          },
          {
            "source": "gemini_search_query",
            "text": "Southbank Centre winter events exhibitions restaurants bars"
          }
        ]
      },
      {
        "tagId": "rooftop_sunset_views",
        "label": "Rooftop & Sunset Views",
        "type": "core",
        "category": "after_dark_social",
        "casScore": 23,
        "breakdown": {
          "search": 0,
          "gemini": 61,
          "editorial": 5,
          "social": 17
        },
        "sourcePattern": {
          "id": "ai_curated",
          "label": "AI & Editorial Led"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "Where should I stay on London South Bank or Bankside for... [rooftop]"
          },
          {
            "source": "gemini_search_query",
            "text": "design hotels south bank london boutique rooftop bar"
          },
          {
            "source": "gemini_search_query",
            "text": "best boutique hotels london south bank bankside rooftop quiet design"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best independent restaurants, cafes, roofto... [rooftop, sunset drinks, rooftop bars]"
          },
          {
            "source": "gemini_search_query",
            "text": "hidden gems cafes rooftop bars South Bank London 2025 2026"
          }
        ]
      },
      {
        "tagId": "street_art_urban_culture",
        "label": "Street Art & Urban Culture",
        "type": "core",
        "category": "culture_art",
        "casScore": 17,
        "breakdown": {
          "search": 6,
          "gemini": 29,
          "editorial": 16,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "south bank london skatepark"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best independent restaurants, cafes, roofto... [graffiti]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy South Bank London without getting stuck i... [street art, graffiti]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter walks, art exhibitions and even... [graffiti]"
          },
          {
            "source": "Google News UK (South Bank Winter & Culture)",
            "text": "‘It’s iconic worldwide – it’s special to skateboard there’: the South Bank skatepark turns 50 - The Guardian"
          }
        ]
      },
      {
        "tagId": "wellness_reset",
        "label": "Wellness & Reset",
        "type": "core",
        "category": "wellness_restore",
        "casScore": 15,
        "breakdown": {
          "search": 0,
          "gemini": 29,
          "editorial": 16,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing on London South Bank (SE1) right now in D... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay on London South Bank or Bankside for... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best independent restaurants, cafes, roofto... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy South Bank London without getting stuck i... [spa]"
          },
          {
            "source": "Google News UK (South Bank Winter & Culture)",
            "text": "Young adults with experience of having parents in prison to curate exhibition at London’s Southbank Centre - The Art Newspaper"
          }
        ]
      },
      {
        "tagId": "popups_supper_clubs",
        "label": "Pop-Ups & Supper Clubs",
        "type": "pulse",
        "category": "after_dark_social",
        "casScore": 15,
        "breakdown": {
          "search": 0,
          "gemini": 29,
          "editorial": 0,
          "social": 33
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing on London South Bank (SE1) right now in D... [pop-up]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best independent restaurants, cafes, roofto... [pop-up]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy South Bank London without getting stuck i... [pop-up]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter walks, art exhibitions and even... [pop-up]"
          },
          {
            "source": "social_pulse",
            "text": "[pop-up]"
          }
        ]
      },
      {
        "tagId": "quiet_escapes",
        "label": "Quiet Escapes",
        "type": "core",
        "category": "stay_sanctuary",
        "casScore": 13,
        "breakdown": {
          "search": 0,
          "gemini": 44,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "Where should I stay on London South Bank or Bankside for... [peaceful, tranquil, sanctuary]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy South Bank London without getting stuck i... [peaceful, escape]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter walks, art exhibitions and even... [escape]"
          }
        ]
      },
      {
        "tagId": "hidden_courtyards",
        "label": "Hidden Courtyards",
        "type": "core",
        "category": "makers_retail",
        "casScore": 9,
        "breakdown": {
          "search": 0,
          "gemini": 20,
          "editorial": 0,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What are the best independent restaurants, cafes, roofto... [hidden gem]"
          },
          {
            "source": "gemini_search_query",
            "text": "hidden gems cafes rooftop bars South Bank London 2025 2026"
          },
          {
            "source": "gemini_search_query",
            "text": "hidden gems South Bank London Queen Walk alternatives"
          },
          {
            "source": "social_pulse",
            "text": "[hidden gem]"
          }
        ]
      },
      {
        "tagId": "design_led_hotels",
        "label": "Design-Led Hotels",
        "type": "core",
        "category": "stay_sanctuary",
        "casScore": 7,
        "breakdown": {
          "search": 0,
          "gemini": 24,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_search_query",
            "text": "design hotels south bank london boutique rooftop bar"
          },
          {
            "source": "gemini_search_query",
            "text": "best boutique hotels london south bank bankside rooftop quiet design"
          }
        ]
      },
      {
        "tagId": "late_night_music",
        "label": "Late-Night Music",
        "type": "core",
        "category": "after_dark_social",
        "casScore": 3,
        "breakdown": {
          "search": 0,
          "gemini": 7,
          "editorial": 5,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "Where should I stay on London South Bank or Bankside for... [nightlife]"
          },
          {
            "source": "Google News UK (South Bank Dining & Hotels)",
            "text": "Hilton London Bankside’s OXBO restaurant serves up Indian fusion menu with live music - The Upcoming"
          }
        ]
      },
      {
        "tagId": "new_noteworthy",
        "label": "New & Noteworthy",
        "type": "pulse",
        "category": "food_drink",
        "casScore": 3,
        "breakdown": {
          "search": 0,
          "gemini": 0,
          "editorial": 16,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "Google News UK (South Bank Winter & Culture)",
            "text": "Dishoom has plans for a new restaurant on London's South Bank - Shortlist"
          },
          {
            "source": "Google News UK (South Bank Winter & Culture)",
            "text": "A new free art gallery just opened near London's South Bank - Shortlist"
          },
          {
            "source": "Google News UK (South Bank Dining & Hotels)",
            "text": "Dishoom has plans for a new restaurant on London's South Bank - Shortlist"
          }
        ]
      },
      {
        "tagId": "slow_mornings",
        "label": "Slow Mornings",
        "type": "core",
        "category": "atmosphere_rhythm",
        "casScore": 2,
        "breakdown": {
          "search": 6,
          "gemini": 0,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "brunch spots london halal"
          }
        ]
      }
    ]
  },
  "fulham-putney": {
    "auditDate": "2026-12-10",
    "taxonomyVersion": "1.0.0",
    "destination": {
      "id": "fulham-putney",
      "name": "Fulham & Putney, London",
      "postcode": "SW6 / SW15"
    },
    "weightsApplied": {
      "search": 0.3,
      "gemini": 0.3,
      "editorial": 0.2,
      "social": 0.2
    },
    "layersStatus": {
      "googleSuggestUkCount": 42,
      "gscRowsCount": 0,
      "geminiGroundedRan": true,
      "editorialRssMatches": 83,
      "socialPulseRan": true
    },
    "topCitations": [
      {
        "domain": "fulhampier.com",
        "count": 6
      },
      {
        "domain": "knowfulham.com",
        "count": 4
      },
      {
        "domain": "fulhampierhotel.co.uk",
        "count": 3
      },
      {
        "domain": "positivelyputney.co.uk",
        "count": 3
      },
      {
        "domain": "timeout.com",
        "count": 2
      },
      {
        "domain": "eventslist.co.uk",
        "count": 2
      },
      {
        "domain": "fulhamwire.co.uk",
        "count": 2
      },
      {
        "domain": "thelodgehotellondon.com",
        "count": 2
      },
      {
        "domain": "timeandleisure.co.uk",
        "count": 2
      },
      {
        "domain": "putneyexchange.co.uk",
        "count": 2
      }
    ],
    "accommodationAudit": {
      "auditedAt": "2026-12-11",
      "methodology": "equal_seed_5v5_search_breadth_plus_unified_rss_share",
      "equalSeedSearch": {
        "seedsPerSide": 5,
        "experienceQueryCount": 16,
        "stayQueryCount": 19,
        "experienceSharePct": 46,
        "staySharePct": 54,
        "sampleExperienceQueries": [
          "fulham london things to do",
          "things to do near fulham london",
          "best things to do in fulham london",
          "fun things to do in fulham london",
          "is fulham a good place to live in london"
        ],
        "sampleStayQueries": [
          "fulham london hotels",
          "fulham london accommodation",
          "london fulham hotel premier inn",
          "london fulham hotel reviews",
          "london fulham hotel tripadvisor"
        ]
      },
      "unifiedEditorial": {
        "totalArticlesSampled": 60,
        "experienceMatches": 29,
        "stayMatches": 6,
        "experienceSharePct": 83,
        "staySharePct": 17
      },
      "totalUkStayFormatQueries": 35,
      "hotelsSharePct": 34,
      "altStaySharePct": 51,
      "formats": [
        {
          "id": "hotels_boutique",
          "label": "Hotels & Boutique Stays",
          "shortLabel": "Hotels",
          "color": "#38bdf8",
          "ukQueryCount": 12,
          "editorialCount": 43,
          "sampleQueries": [
            "fulham london hotels",
            "fulham london accommodation",
            "london fulham hotel premier inn",
            "london fulham hotel reviews",
            "london fulham hotel tripadvisor",
            "fulham road london hotels"
          ],
          "sampleHeadlines": [
            "Fulham Pier Hotel Review - Condé Nast Traveler",
            "Fulham Pier, London – Hotel Review - CN Traveller",
            "The swish London hotel — in a surprising location - The Times"
          ],
          "sharePct": 34
        },
        {
          "id": "airbnb_aparthotels",
          "label": "Airbnb & Aparthotels",
          "shortLabel": "Airbnb / Apt",
          "color": "#fb7185",
          "ukQueryCount": 11,
          "editorialCount": 4,
          "sampleQueries": [
            "airbnb fulham london",
            "airbnb fulham road london",
            "airbnb fulham broadway london",
            "airbnb fulham palace road london",
            "is airbnb legal in london",
            "london airbnb rules"
          ],
          "sampleHeadlines": [
            "New Aparthotel Opens on North End Road - FulhamSW6",
            "My Favorite Airbnb: A 19th-Century Stone Lodge in Southwest London - Condé Nast Traveler",
            "This London AirBnb has been rated as one of the best in the world - London Evening Standard"
          ],
          "sharePct": 31
        },
        {
          "id": "hostels_budget",
          "label": "Hostels & Budget Stays",
          "shortLabel": "Hostels / Budget",
          "color": "#a78bfa",
          "ukQueryCount": 7,
          "editorialCount": 1,
          "sampleQueries": [
            "hostel fulham london",
            "is fulham a good place to stay in london",
            "are hostels safe in london",
            "is fulham a good place to live in london",
            "cheap hotels fulham london",
            "cheap hotels fulham broadway london"
          ],
          "sampleHeadlines": [
            "West London residents fear homeless hostel will turn neighbourhood into a 'ghetto' - My London"
          ],
          "sharePct": 20
        },
        {
          "id": "bnb_inns",
          "label": "B&Bs & Pubs with Rooms",
          "shortLabel": "B&Bs / Inns",
          "color": "#fbbf24",
          "ukQueryCount": 5,
          "editorialCount": 3,
          "sampleQueries": [
            "bed and breakfast fulham london",
            "b&b fulham london",
            "air b and b fulham london",
            "is fulham a good place to stay in london",
            "is fulham a good place to live in london"
          ],
          "sampleHeadlines": [
            "The Premier Inn on Putney Bridge is closing in June - Putney.news",
            "Whitbread unveils first hub by Premier Inn hotel outside central London - Whitbread",
            "Heathrow Airport Holiday Inn used as coronavirus quarantine centre breaks silence - My London"
          ],
          "sharePct": 14
        },
        {
          "id": "spa_resort",
          "label": "Spa & Resort Stays",
          "shortLabel": "Spa / Resort",
          "color": "#34d399",
          "ukQueryCount": 0,
          "editorialCount": 1,
          "sampleQueries": [],
          "sampleHeadlines": [
            "‘I stayed at London’s new urban resort hotel next door to a major football stadium’ - Hackney Gazette"
          ],
          "sharePct": 0
        }
      ],
      "proximityQueries": [
        {
          "seed": "hotels near fulham broadway",
          "suggestions": [
            "hotels near fulham broadway",
            "hotels near fulham broadway station",
            "hotels near fulham broadway tube station",
            "hotels near fulham road london",
            "hotels near fulham road"
          ]
        },
        {
          "seed": "hotels near putney bridge",
          "suggestions": [
            "hotels near putney bridge",
            "hotels near putney bridge london",
            "hotels near putney bridge tube station",
            "hotels near pulteney bridge bath",
            "accommodation near putney bridge"
          ]
        },
        {
          "seed": "hotels near stamford bridge",
          "suggestions": [
            "hotels near stamford bridge",
            "hotels near stamford bridge stadium",
            "hotels near stamford bridge york",
            "hotels near stamford bridge stadium london",
            "hotels near stamford bridge yorkshire"
          ]
        }
      ],
      "vibePositioning": {
        "top5ActiveVibesAvg": 58,
        "stayLedVibesAvg": 16,
        "gapPts": 42
      }
    },
    "rankedTags": [
      {
        "tagId": "food_drink_finds",
        "label": "Food & Drink Finds",
        "type": "core",
        "category": "food_drink",
        "casScore": 81,
        "breakdown": {
          "search": 100,
          "gemini": 73,
          "editorial": 44,
          "social": 100
        },
        "sourcePattern": {
          "id": "consensus",
          "label": "Multi-Channel Consensus"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "fulham london restaurants"
          },
          {
            "source": "google_suggest_uk",
            "text": "fulham london food"
          },
          {
            "source": "google_suggest_uk",
            "text": "fulham road london restaurants"
          },
          {
            "source": "google_suggest_uk",
            "text": "fulham london best restaurants"
          },
          {
            "source": "google_suggest_uk",
            "text": "fulham broadway restaurants london"
          }
        ]
      },
      {
        "tagId": "parks_green_spaces",
        "label": "Parks & Green Spaces",
        "type": "core",
        "category": "nature_water",
        "casScore": 70,
        "breakdown": {
          "search": 0,
          "gemini": 100,
          "editorial": 100,
          "social": 100
        },
        "sourcePattern": {
          "id": "consensus",
          "label": "Multi-Channel Consensus"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Fulham and Putney, London (SW6/SW15) r... [park, walk]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Fulham or Putney London for a rel... [richmond park, park, green]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, riverside pubs, specialit... [park, green, walk]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best hidden gems, gardens and quiet Thames ... [park, green, walk]"
          },
          {
            "source": "gemini_search_query",
            "text": "hidden gems gardens quiet Thames walks Fulham Putney London"
          }
        ]
      },
      {
        "tagId": "great_coffee",
        "label": "Great Coffee",
        "type": "core",
        "category": "food_drink",
        "casScore": 53,
        "breakdown": {
          "search": 71,
          "gemini": 43,
          "editorial": 11,
          "social": 83
        },
        "sourcePattern": {
          "id": "search_led",
          "label": "Search-Led Demand"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "fulham london cafe"
          },
          {
            "source": "google_suggest_uk",
            "text": "cafes to study in london"
          },
          {
            "source": "google_suggest_uk",
            "text": "cafes in central london"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Fulham or Putney London for a rel... [coffee, cafe, cafes]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, riverside pubs, specialit... [coffee, speciality coffee]"
          }
        ]
      },
      {
        "tagId": "waterfront_riverside",
        "label": "Waterfront & Riverside",
        "type": "core",
        "category": "nature_water",
        "casScore": 50,
        "breakdown": {
          "search": 0,
          "gemini": 86,
          "editorial": 39,
          "social": 83
        },
        "sourcePattern": {
          "id": "social_hype",
          "label": "Social-Led Hype"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Fulham and Putney, London (SW6/SW15) r... [riverside, river thames]"
          },
          {
            "source": "gemini_search_query",
            "text": "Fulham and Putney events December 2026 winter riverside"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Fulham or Putney London for a rel... [riverside, boat, riverside walks]"
          },
          {
            "source": "gemini_search_query",
            "text": "best places to stay Fulham Putney riverside hotel"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, riverside pubs, specialit... [riverside, boat]"
          }
        ]
      },
      {
        "tagId": "seasonal_walks_views",
        "label": "Seasonal Walks & Views",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 38,
        "breakdown": {
          "search": 0,
          "gemini": 52,
          "editorial": 94,
          "social": 17
        },
        "sourcePattern": {
          "id": "editorial_led",
          "label": "Editorial & Calendar Led"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Fulham and Putney, London (SW6/SW15) r... [winter, christmas]"
          },
          {
            "source": "gemini_search_query",
            "text": "Fulham and Putney events December 2026 winter riverside"
          },
          {
            "source": "gemini_answer",
            "text": "What winter events, markets or seasonal experiences are ... [winter, christmas]"
          },
          {
            "source": "gemini_search_query",
            "text": "Christmas market Fulham Palace 2026"
          },
          {
            "source": "gemini_search_query",
            "text": "Fulham December events 2026 winter market"
          }
        ]
      },
      {
        "tagId": "hidden_gems",
        "label": "Hidden Gems",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 35,
        "breakdown": {
          "search": 0,
          "gemini": 47,
          "editorial": 6,
          "social": 100
        },
        "sourcePattern": {
          "id": "social_hype",
          "label": "Social-Led Hype"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Fulham and Putney, London (SW6/SW15) r... [crowd]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best hidden gems, gardens and quiet Thames ... [crowd, hidden gem, hidden gems]"
          },
          {
            "source": "gemini_search_query",
            "text": "hidden gems gardens quiet Thames walks Fulham Putney London"
          },
          {
            "source": "gemini_search_query",
            "text": "Fulham Putney hidden gems quiet walks gardens"
          },
          {
            "source": "Google News UK (Fulham & Putney Dining & Pier)",
            "text": "Ruth's, Putney, review: Your Instagram crush would like it here - London Evening Standard"
          }
        ]
      },
      {
        "tagId": "festivals_local_markets",
        "label": "Festivals & Local Markets",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 26,
        "breakdown": {
          "search": 0,
          "gemini": 47,
          "editorial": 28,
          "social": 33
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Fulham and Putney, London (SW6/SW15) r... [market, christmas market]"
          },
          {
            "source": "gemini_answer",
            "text": "What winter events, markets or seasonal experiences are ... [market, christmas market]"
          },
          {
            "source": "gemini_search_query",
            "text": "Christmas market Fulham Palace 2026"
          },
          {
            "source": "gemini_search_query",
            "text": "Fulham December events 2026 winter market"
          },
          {
            "source": "gemini_search_query",
            "text": "Putney December events 2026 winter market"
          }
        ]
      },
      {
        "tagId": "quiet_escapes",
        "label": "Quiet Escapes",
        "type": "core",
        "category": "stay_sanctuary",
        "casScore": 19,
        "breakdown": {
          "search": 0,
          "gemini": 45,
          "editorial": 11,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Fulham and Putney, London (SW6/SW15) r... [escape]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Fulham or Putney London for a rel... [sanctuary]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, riverside pubs, specialit... [tranquil]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best hidden gems, gardens and quiet Thames ... [peaceful, escape, tranquil]"
          },
          {
            "source": "gemini_answer",
            "text": "What winter events, markets or seasonal experiences are ... [escape]"
          }
        ]
      },
      {
        "tagId": "indie_shops",
        "label": "Indie Shops",
        "type": "core",
        "category": "makers_retail",
        "casScore": 18,
        "breakdown": {
          "search": 0,
          "gemini": 38,
          "editorial": 0,
          "social": 33
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Fulham or Putney London for a rel... [independent]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, riverside pubs, specialit... [artisan]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best hidden gems, gardens and quiet Thames ... [independent, bookshop]"
          },
          {
            "source": "gemini_answer",
            "text": "What winter events, markets or seasonal experiences are ... [independent, artisan]"
          },
          {
            "source": "social_pulse",
            "text": "[independent]"
          }
        ]
      },
      {
        "tagId": "art_culture",
        "label": "Art & Culture",
        "type": "core",
        "category": "culture_art",
        "casScore": 16,
        "breakdown": {
          "search": 0,
          "gemini": 32,
          "editorial": 0,
          "social": 33
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Fulham and Putney, London (SW6/SW15) r... [historic]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Fulham or Putney London for a rel... [historic]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best hidden gems, gardens and quiet Thames ... [historic]"
          },
          {
            "source": "gemini_answer",
            "text": "What winter events, markets or seasonal experiences are ... [theatre, historic]"
          },
          {
            "source": "social_pulse",
            "text": "[historic]"
          }
        ]
      },
      {
        "tagId": "wellness_reset",
        "label": "Wellness & Reset",
        "type": "core",
        "category": "wellness_restore",
        "casScore": 16,
        "breakdown": {
          "search": 0,
          "gemini": 26,
          "editorial": 22,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Fulham and Putney, London (SW6/SW15) r... [spa, wellness]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Fulham or Putney London for a rel... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best hidden gems, gardens and quiet Thames ... [spa]"
          },
          {
            "source": "Google News UK (Fulham & Putney Dining & Pier)",
            "text": "Sæl Spa at Fulham Pier, London - Hospitality Interiors"
          },
          {
            "source": "Google News UK (Fulham & Putney Dining & Pier)",
            "text": "New wellness destination planned for London’s Fulham Pier - European Spa Magazine"
          }
        ]
      },
      {
        "tagId": "whats_on_art_exhibitions",
        "label": "What's On: Art & Exhibitions",
        "type": "pulse",
        "category": "culture_art",
        "casScore": 16,
        "breakdown": {
          "search": 0,
          "gemini": 46,
          "editorial": 11,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Fulham and Putney, London (SW6/SW15) r... [event]"
          },
          {
            "source": "gemini_search_query",
            "text": "Fulham and Putney events December 2026 winter riverside"
          },
          {
            "source": "gemini_search_query",
            "text": "Fulham Pier London opening date events"
          },
          {
            "source": "gemini_answer",
            "text": "What winter events, markets or seasonal experiences are ... [panto, event]"
          },
          {
            "source": "gemini_search_query",
            "text": "Fulham December events 2026 winter market"
          }
        ]
      },
      {
        "tagId": "design_led_hotels",
        "label": "Design-Led Hotels",
        "type": "core",
        "category": "stay_sanctuary",
        "casScore": 12,
        "breakdown": {
          "search": 0,
          "gemini": 40,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Fulham or Putney London for a rel... [boutique hotel, harbour hotel, where to stay]"
          },
          {
            "source": "gemini_search_query",
            "text": "boutique hotels Putney London"
          },
          {
            "source": "gemini_search_query",
            "text": "boutique hotels Fulham London"
          }
        ]
      },
      {
        "tagId": "hidden_courtyards",
        "label": "Hidden Courtyards",
        "type": "core",
        "category": "makers_retail",
        "casScore": 12,
        "breakdown": {
          "search": 0,
          "gemini": 30,
          "editorial": 0,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What are the best hidden gems, gardens and quiet Thames ... [hidden gem, secret garden, secret gardens]"
          },
          {
            "source": "gemini_search_query",
            "text": "hidden gems gardens quiet Thames walks Fulham Putney London"
          },
          {
            "source": "gemini_search_query",
            "text": "Fulham Putney hidden gems quiet walks gardens"
          },
          {
            "source": "social_pulse",
            "text": "[hidden gem]"
          }
        ]
      },
      {
        "tagId": "slow_mornings",
        "label": "Slow Mornings",
        "type": "core",
        "category": "atmosphere_rhythm",
        "casScore": 10,
        "breakdown": {
          "search": 0,
          "gemini": 19,
          "editorial": 6,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Fulham or Putney London for a rel... [brunch, morning walk]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, riverside pubs, specialit... [brunch]"
          },
          {
            "source": "Google News UK (Fulham & Putney Dining & Pier)",
            "text": "Lockdown Bakehouse's pastries and Australian brunches are coming to Putney - Hot Dinners"
          },
          {
            "source": "social_pulse",
            "text": "[brunch]"
          }
        ]
      },
      {
        "tagId": "late_night_music",
        "label": "Late-Night Music",
        "type": "core",
        "category": "after_dark_social",
        "casScore": 10,
        "breakdown": {
          "search": 0,
          "gemini": 13,
          "editorial": 11,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Fulham and Putney, London (SW6/SW15) r... [jazz]"
          },
          {
            "source": "gemini_answer",
            "text": "What winter events, markets or seasonal experiences are ... [live music]"
          },
          {
            "source": "Google News UK (Fulham & Putney Dining & Pier)",
            "text": "EFG London Jazz Festival Coming to Fulham Pier - FulhamSW6"
          },
          {
            "source": "Google News UK (Fulham & Putney Dining & Pier)",
            "text": "Fulham burger restaurant returns with another late night opening application - answer is still no - My London"
          },
          {
            "source": "social_pulse",
            "text": "[live music]"
          }
        ]
      },
      {
        "tagId": "new_noteworthy",
        "label": "New & Noteworthy",
        "type": "pulse",
        "category": "food_drink",
        "casScore": 5,
        "breakdown": {
          "search": 0,
          "gemini": 18,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, riverside pubs, specialit... [new opening, new openings]"
          },
          {
            "source": "gemini_search_query",
            "text": "new restaurant openings Fulham Putney riverside pubs"
          }
        ]
      },
      {
        "tagId": "popups_supper_clubs",
        "label": "Pop-Ups & Supper Clubs",
        "type": "pulse",
        "category": "after_dark_social",
        "casScore": 4,
        "breakdown": {
          "search": 0,
          "gemini": 13,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Fulham and Putney, London (SW6/SW15) r... [pop-up]"
          },
          {
            "source": "gemini_answer",
            "text": "What winter events, markets or seasonal experiences are ... [pop-up]"
          }
        ]
      },
      {
        "tagId": "rooftop_sunset_views",
        "label": "Rooftop & Sunset Views",
        "type": "core",
        "category": "after_dark_social",
        "casScore": 0,
        "breakdown": {
          "search": 0,
          "gemini": 0,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": []
      },
      {
        "tagId": "street_art_urban_culture",
        "label": "Street Art & Urban Culture",
        "type": "core",
        "category": "culture_art",
        "casScore": 0,
        "breakdown": {
          "search": 0,
          "gemini": 0,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": []
      }
    ]
  },
  "borough-bermondsey": {
    "auditDate": "2026-12-10",
    "taxonomyVersion": "1.0.0",
    "destination": {
      "id": "borough-bermondsey",
      "name": "Borough & Bermondsey, London",
      "postcode": "SE1"
    },
    "weightsApplied": {
      "search": 0.3,
      "gemini": 0.3,
      "editorial": 0.2,
      "social": 0.2
    },
    "layersStatus": {
      "googleSuggestUkCount": 68,
      "gscRowsCount": 0,
      "geminiGroundedRan": true,
      "editorialRssMatches": 92,
      "socialPulseRan": true
    },
    "topCitations": [
      {
        "domain": "boroughmarket.org.uk",
        "count": 4
      },
      {
        "domain": "whitecube.com",
        "count": 3
      },
      {
        "domain": "bermondseystreet.london",
        "count": 2
      },
      {
        "domain": "hot-dinners.com",
        "count": 2
      },
      {
        "domain": "reddit.com",
        "count": 2
      },
      {
        "domain": "tui.co.uk",
        "count": 1
      },
      {
        "domain": "trip.com",
        "count": 1
      },
      {
        "domain": "whitebankfineart.co.uk",
        "count": 1
      },
      {
        "domain": "coolcuration.com",
        "count": 1
      },
      {
        "domain": "bermondsey.london",
        "count": 1
      }
    ],
    "accommodationAudit": {
      "auditedAt": "2026-12-11",
      "methodology": "equal_seed_5v5_search_breadth_plus_unified_rss_share",
      "equalSeedSearch": {
        "seedsPerSide": 5,
        "experienceQueryCount": 21,
        "stayQueryCount": 14,
        "experienceSharePct": 60,
        "staySharePct": 40,
        "sampleExperienceQueries": [
          "borough market london things to do",
          "london things to do near borough market",
          "what to do at borough market london",
          "what is borough market in london",
          "borough market london restaurants"
        ],
        "sampleStayQueries": [
          "borough market london hotels",
          "hotels near borough market london",
          "best hotels near borough market london",
          "hotels close to borough market london",
          "cheap hotels near borough market london"
        ]
      },
      "unifiedEditorial": {
        "totalArticlesSampled": 60,
        "experienceMatches": 56,
        "stayMatches": 1,
        "experienceSharePct": 98,
        "staySharePct": 2
      },
      "totalUkStayFormatQueries": 19,
      "hotelsSharePct": 53,
      "altStaySharePct": 47,
      "formats": [
        {
          "id": "hotels_boutique",
          "label": "Hotels & Boutique Stays",
          "shortLabel": "Hotels",
          "color": "#38bdf8",
          "ukQueryCount": 10,
          "editorialCount": 29,
          "sampleQueries": [
            "borough market london hotels",
            "hotels near borough market london",
            "best hotels near borough market london",
            "hotels close to borough market london",
            "cheap hotels near borough market london",
            "marriott hotels near borough market london"
          ],
          "sampleHeadlines": [
            "Borough Market stalwart Roast to double up with Shoreditch hotel restaurant - restaurantonline.co.uk",
            "A Huge New Hotel Next to Borough Market Will Have a ‘Sky Bar’ and Roof Terrace - Time Out Worldwide",
            "Second outpost of Roast to open within Virgin Hotels London Shoreditch - The Caterer"
          ],
          "sharePct": 53
        },
        {
          "id": "airbnb_aparthotels",
          "label": "Airbnb & Aparthotels",
          "shortLabel": "Airbnb / Apt",
          "color": "#fb7185",
          "ukQueryCount": 5,
          "editorialCount": 1,
          "sampleQueries": [
            "airbnb borough market london",
            "what to do at borough market london",
            "what is borough market in london",
            "apartments near borough market london",
            "what part of london is borough market"
          ],
          "sampleHeadlines": [
            "Disused park near London’s historic Borough Market transformed into thriving urban community allotment by ‘Airbnb for garden space’ AllotMe - London Post"
          ],
          "sharePct": 26
        },
        {
          "id": "hostels_budget",
          "label": "Hostels & Budget Stays",
          "shortLabel": "Hostels / Budget",
          "color": "#a78bfa",
          "ukQueryCount": 4,
          "editorialCount": 0,
          "sampleQueries": [
            "cheap hotels near borough market london",
            "hotels borough market london",
            "what to do at borough market london",
            "what is borough market in london"
          ],
          "sampleHeadlines": [],
          "sharePct": 21
        },
        {
          "id": "spa_resort",
          "label": "Spa & Resort Stays",
          "shortLabel": "Spa / Resort",
          "color": "#34d399",
          "ukQueryCount": 0,
          "editorialCount": 0,
          "sampleQueries": [],
          "sampleHeadlines": [],
          "sharePct": 0
        },
        {
          "id": "bnb_inns",
          "label": "B&Bs & Pubs with Rooms",
          "shortLabel": "B&Bs / Inns",
          "color": "#fbbf24",
          "ukQueryCount": 0,
          "editorialCount": 1,
          "sampleQueries": [],
          "sampleHeadlines": [
            "Residence Inn London Bridge - Time Out Worldwide"
          ],
          "sharePct": 0
        }
      ],
      "proximityQueries": [
        {
          "seed": "hotels near borough market",
          "suggestions": [
            "hotels near borough market",
            "hotels near borough market london",
            "hotels near borough market with parking",
            "accommodation near borough market london",
            "accommodation near borough market"
          ]
        },
        {
          "seed": "hotels near london bridge",
          "suggestions": [
            "hotels near london bridge",
            "hotels near london bridge station",
            "hotels near london bridge hospital",
            "hotels near london bridge train station",
            "hotels near london bridge lake havasu"
          ]
        },
        {
          "seed": "hotels near bermondsey street",
          "suggestions": [
            "hotels near bermondsey street london",
            "hotels near bermondsey street",
            "hotels near bond street",
            "hotels near bond street london",
            "hotels near bond street station"
          ]
        }
      ],
      "vibePositioning": {
        "top5ActiveVibesAvg": 55,
        "stayLedVibesAvg": 9,
        "gapPts": 46
      }
    },
    "rankedTags": [
      {
        "tagId": "festivals_local_markets",
        "label": "Festivals & Local Markets",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 81,
        "breakdown": {
          "search": 100,
          "gemini": 82,
          "editorial": 100,
          "social": 33
        },
        "sourcePattern": {
          "id": "consensus",
          "label": "Multi-Channel Consensus"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "borough market london hours"
          },
          {
            "source": "google_suggest_uk",
            "text": "borough market london opening times"
          },
          {
            "source": "google_suggest_uk",
            "text": "borough market london bridge"
          },
          {
            "source": "google_suggest_uk",
            "text": "borough market london england"
          },
          {
            "source": "google_suggest_uk",
            "text": "borough market london map"
          }
        ]
      },
      {
        "tagId": "food_drink_finds",
        "label": "Food & Drink Finds",
        "type": "core",
        "category": "food_drink",
        "casScore": 60,
        "breakdown": {
          "search": 42,
          "gemini": 99,
          "editorial": 38,
          "social": 50
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "borough market london restaurants"
          },
          {
            "source": "google_suggest_uk",
            "text": "borough market london food"
          },
          {
            "source": "google_suggest_uk",
            "text": "bermondsey street london restaurants"
          },
          {
            "source": "google_suggest_uk",
            "text": "bermondsey street london bridge restaurants"
          },
          {
            "source": "google_suggest_uk",
            "text": "bermondsey street london food"
          }
        ]
      },
      {
        "tagId": "great_coffee",
        "label": "Great Coffee",
        "type": "core",
        "category": "food_drink",
        "casScore": 51,
        "breakdown": {
          "search": 32,
          "gemini": 72,
          "editorial": 16,
          "social": 83
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "bermondsey coffee shops"
          },
          {
            "source": "google_suggest_uk",
            "text": "bermondsey coffee"
          },
          {
            "source": "google_suggest_uk",
            "text": "bermondsey coffee roasters"
          },
          {
            "source": "google_suggest_uk",
            "text": "bermondsey coffee place"
          },
          {
            "source": "google_suggest_uk",
            "text": "coffee bermondsey street"
          }
        ]
      },
      {
        "tagId": "hidden_gems",
        "label": "Hidden Gems",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 43,
        "breakdown": {
          "search": 13,
          "gemini": 63,
          "editorial": 0,
          "social": 100
        },
        "sourcePattern": {
          "id": "social_hype",
          "label": "Social-Led Hype"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "bermondsey hidden gems"
          },
          {
            "source": "google_suggest_uk",
            "text": "hidden gems outside london"
          },
          {
            "source": "gemini_answer",
            "text": "What is vibing in Borough and Bermondsey, London (SE1) r... [crowd]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy Borough Market and Bermondsey without get... [crowd, hidden gem, hidden gems]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter markets, galleries (like White ... [crowd, hidden gem, hidden gems]"
          }
        ]
      },
      {
        "tagId": "art_culture",
        "label": "Art & Culture",
        "type": "core",
        "category": "culture_art",
        "casScore": 40,
        "breakdown": {
          "search": 0,
          "gemini": 100,
          "editorial": 1,
          "social": 50
        },
        "sourcePattern": {
          "id": "ai_curated",
          "label": "AI & Editorial Led"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Borough and Bermondsey, London (SE1) r... [gallery, historic, contemporary art]"
          },
          {
            "source": "gemini_search_query",
            "text": "White Cube Bermondsey exhibitions December 2026"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Borough or Bermondsey London for ... [museum, architecture, historic]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, speciality coffee roaster... [historic]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy Borough Market and Bermondsey without get... [architecture, historic]"
          }
        ]
      },
      {
        "tagId": "seasonal_walks_views",
        "label": "Seasonal Walks & Views",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 34,
        "breakdown": {
          "search": 39,
          "gemini": 61,
          "editorial": 3,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "borough market london christmas"
          },
          {
            "source": "google_suggest_uk",
            "text": "borough market christmas 2026"
          },
          {
            "source": "google_suggest_uk",
            "text": "borough market christmas market"
          },
          {
            "source": "google_suggest_uk",
            "text": "borough market christmas opening times"
          },
          {
            "source": "google_suggest_uk",
            "text": "borough market christmas hours"
          }
        ]
      },
      {
        "tagId": "indie_shops",
        "label": "Indie Shops",
        "type": "core",
        "category": "makers_retail",
        "casScore": 30,
        "breakdown": {
          "search": 0,
          "gemini": 73,
          "editorial": 8,
          "social": 33
        },
        "sourcePattern": {
          "id": "ai_curated",
          "label": "AI & Editorial Led"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Borough and Bermondsey, London (SE1) r... [independent, bookshop, artisan]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Borough or Bermondsey London for ... [independent, artisan]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, speciality coffee roaster... [independent, artisan]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy Borough Market and Bermondsey without get... [independent, artisan]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter markets, galleries (like White ... [artisan]"
          }
        ]
      },
      {
        "tagId": "parks_green_spaces",
        "label": "Parks & Green Spaces",
        "type": "core",
        "category": "nature_water",
        "casScore": 25,
        "breakdown": {
          "search": 3,
          "gemini": 59,
          "editorial": 0,
          "social": 33
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "london bridge hotels with parking"
          },
          {
            "source": "gemini_answer",
            "text": "What is vibing in Borough and Bermondsey, London (SE1) r... [park, walk]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Borough or Bermondsey London for ... [walk]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, speciality coffee roaster... [walk]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy Borough Market and Bermondsey without get... [walk]"
          }
        ]
      },
      {
        "tagId": "whats_on_art_exhibitions",
        "label": "What's On: Art & Exhibitions",
        "type": "pulse",
        "category": "culture_art",
        "casScore": 20,
        "breakdown": {
          "search": 0,
          "gemini": 60,
          "editorial": 8,
          "social": 0
        },
        "sourcePattern": {
          "id": "ai_curated",
          "label": "AI & Editorial Led"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Borough and Bermondsey, London (SE1) r... [exhibition, winter show, event]"
          },
          {
            "source": "gemini_search_query",
            "text": "Bermondsey Street winter events London SE1"
          },
          {
            "source": "gemini_search_query",
            "text": "Borough Market winter December 2026 events"
          },
          {
            "source": "gemini_search_query",
            "text": "White Cube Bermondsey exhibitions December 2026"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter markets, galleries (like White ... [exhibition]"
          }
        ]
      },
      {
        "tagId": "wellness_reset",
        "label": "Wellness & Reset",
        "type": "core",
        "category": "wellness_restore",
        "casScore": 19,
        "breakdown": {
          "search": 3,
          "gemini": 37,
          "editorial": 3,
          "social": 33
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "london bridge hotels with spa"
          },
          {
            "source": "gemini_answer",
            "text": "What is vibing in Borough and Bermondsey, London (SE1) r... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Borough or Bermondsey London for ... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, speciality coffee roaster... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy Borough Market and Bermondsey without get... [spa]"
          }
        ]
      },
      {
        "tagId": "hidden_courtyards",
        "label": "Hidden Courtyards",
        "type": "core",
        "category": "makers_retail",
        "casScore": 18,
        "breakdown": {
          "search": 6,
          "gemini": 43,
          "editorial": 0,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "bermondsey hidden gems"
          },
          {
            "source": "google_suggest_uk",
            "text": "hidden gems outside london"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy Borough Market and Bermondsey without get... [hidden gem, alley]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter markets, galleries (like White ... [hidden gem, hidden courtyard, alley]"
          },
          {
            "source": "gemini_search_query",
            "text": "hidden gems Borough Bermondsey SE1 London"
          }
        ]
      },
      {
        "tagId": "quiet_escapes",
        "label": "Quiet Escapes",
        "type": "core",
        "category": "stay_sanctuary",
        "casScore": 11,
        "breakdown": {
          "search": 0,
          "gemini": 37,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "How do I enjoy Borough Market and Bermondsey without get... [escape, calm]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter markets, galleries (like White ... [peaceful, escape, escape the crowds]"
          }
        ]
      },
      {
        "tagId": "waterfront_riverside",
        "label": "Waterfront & Riverside",
        "type": "core",
        "category": "nature_water",
        "casScore": 9,
        "breakdown": {
          "search": 0,
          "gemini": 29,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Borough and Bermondsey, London (SE1) r... [riverside]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Borough or Bermondsey London for ... [riverside]"
          },
          {
            "source": "gemini_answer",
            "text": "How do I enjoy Borough Market and Bermondsey without get... [riverside]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter markets, galleries (like White ... [riverside]"
          }
        ]
      },
      {
        "tagId": "popups_supper_clubs",
        "label": "Pop-Ups & Supper Clubs",
        "type": "pulse",
        "category": "after_dark_social",
        "casScore": 8,
        "breakdown": {
          "search": 0,
          "gemini": 15,
          "editorial": 0,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Borough and Bermondsey, London (SE1) r... [pop-up]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best winter markets, galleries (like White ... [pop-up]"
          },
          {
            "source": "social_pulse",
            "text": "[pop up]"
          }
        ]
      },
      {
        "tagId": "design_led_hotels",
        "label": "Design-Led Hotels",
        "type": "core",
        "category": "stay_sanctuary",
        "casScore": 7,
        "breakdown": {
          "search": 0,
          "gemini": 24,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_search_query",
            "text": "design hotels bermondsey london borough market"
          },
          {
            "source": "gemini_search_query",
            "text": "best boutique hotels borough bermondsey london foodie design"
          }
        ]
      },
      {
        "tagId": "slow_mornings",
        "label": "Slow Mornings",
        "type": "core",
        "category": "atmosphere_rhythm",
        "casScore": 3,
        "breakdown": {
          "search": 0,
          "gemini": 0,
          "editorial": 0,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "social_pulse",
            "text": "[morning coffee]"
          }
        ]
      },
      {
        "tagId": "rooftop_sunset_views",
        "label": "Rooftop & Sunset Views",
        "type": "core",
        "category": "after_dark_social",
        "casScore": 2,
        "breakdown": {
          "search": 0,
          "gemini": 7,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Borough or Bermondsey London for ... [rooftop]"
          }
        ]
      },
      {
        "tagId": "late_night_music",
        "label": "Late-Night Music",
        "type": "core",
        "category": "after_dark_social",
        "casScore": 2,
        "breakdown": {
          "search": 0,
          "gemini": 7,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Borough and Bermondsey, London (SE1) r... [jazz]"
          }
        ]
      },
      {
        "tagId": "new_noteworthy",
        "label": "New & Noteworthy",
        "type": "pulse",
        "category": "food_drink",
        "casScore": 2,
        "breakdown": {
          "search": 0,
          "gemini": 6,
          "editorial": 1,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_search_query",
            "text": "new restaurant openings Borough Bermondsey London 2025 2026"
          },
          {
            "source": "Google News UK (Borough & Bermondsey Food)",
            "text": "Borough Market's Roast branches out to Shoreditch for its first new restaurant in over 20 years - Hot Dinners"
          }
        ]
      },
      {
        "tagId": "street_art_urban_culture",
        "label": "Street Art & Urban Culture",
        "type": "core",
        "category": "culture_art",
        "casScore": 0,
        "breakdown": {
          "search": 0,
          "gemini": 0,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": []
      }
    ]
  },
  "soho": {
    "auditDate": "2026-12-10",
    "taxonomyVersion": "1.0.0",
    "destination": {
      "id": "soho",
      "name": "Soho, London",
      "postcode": "W1"
    },
    "weightsApplied": {
      "search": 0.3,
      "gemini": 0.3,
      "editorial": 0.2,
      "social": 0.2
    },
    "layersStatus": {
      "googleSuggestUkCount": 67,
      "gscRowsCount": 0,
      "geminiGroundedRan": true,
      "editorialRssMatches": 97,
      "socialPulseRan": true
    },
    "topCitations": [
      {
        "domain": "youtube.com",
        "count": 3
      },
      {
        "domain": "timeout.com",
        "count": 3
      },
      {
        "domain": "designmynight.com",
        "count": 2
      },
      {
        "domain": "londonboutique.io",
        "count": 2
      },
      {
        "domain": "londoninsiders.com",
        "count": 2
      },
      {
        "domain": "thisissoho.co.uk",
        "count": 2
      },
      {
        "domain": "soho-london.co.uk",
        "count": 2
      },
      {
        "domain": "shaftesburycapital.com",
        "count": 1
      },
      {
        "domain": "winterfestivallondon.com",
        "count": 1
      },
      {
        "domain": "localtime.ai",
        "count": 1
      }
    ],
    "accommodationAudit": {
      "auditedAt": "2026-12-11",
      "methodology": "equal_seed_5v5_search_breadth_plus_unified_rss_share",
      "equalSeedSearch": {
        "seedsPerSide": 5,
        "experienceQueryCount": 41,
        "stayQueryCount": 37,
        "experienceSharePct": 53,
        "staySharePct": 47,
        "sampleExperienceQueries": [
          "soho london things to do",
          "soho london things to do at night",
          "soho london things to do for couples",
          "soho london things to see",
          "soho london best things to do"
        ],
        "sampleStayQueries": [
          "soho london hotels",
          "soho london hotels reddit",
          "soho london hotels luxury",
          "soho london hotels cheap",
          "soho london hotels marriott"
        ]
      },
      "unifiedEditorial": {
        "totalArticlesSampled": 60,
        "experienceMatches": 39,
        "stayMatches": 10,
        "experienceSharePct": 80,
        "staySharePct": 20
      },
      "totalUkStayFormatQueries": 76,
      "hotelsSharePct": 29,
      "altStaySharePct": 53,
      "formats": [
        {
          "id": "hotels_boutique",
          "label": "Hotels & Boutique Stays",
          "shortLabel": "Hotels",
          "color": "#38bdf8",
          "ukQueryCount": 22,
          "editorialCount": 51,
          "sampleQueries": [
            "soho london hotels",
            "soho london hotels reddit",
            "soho london hotels luxury",
            "soho london hotels cheap",
            "soho london hotels marriott",
            "soho london hotels top rated"
          ],
          "sampleHeadlines": [
            "Inside London’s new riverside hotel from the founder of Soho House - The Telegraph",
            "I stay in London budget hotels every week and I’ve found a £65 a night gem - The Independent",
            "“I spent 3 nights in a cupboard-sized London hotel room – even my 6ft 2 boyfriend says it’s a budget winner” - Cosmopolitan"
          ],
          "sharePct": 29
        },
        {
          "id": "hostels_budget",
          "label": "Hostels & Budget Stays",
          "shortLabel": "Hostels / Budget",
          "color": "#a78bfa",
          "ukQueryCount": 21,
          "editorialCount": 2,
          "sampleQueries": [
            "hostels soho london",
            "yha soho london",
            "youth hostel soho london",
            "best hostels in soho london",
            "lunch in soho london",
            "soho in london stands for"
          ],
          "sampleHeadlines": [
            "I stay in London budget hotels every week and I’ve found a £65 a night gem - The Independent",
            "‘My Soho flat feels like a hostel because of short-term lets’ - London Evening Standard"
          ],
          "sharePct": 28
        },
        {
          "id": "airbnb_aparthotels",
          "label": "Airbnb & Aparthotels",
          "shortLabel": "Airbnb / Apt",
          "color": "#fb7185",
          "ukQueryCount": 19,
          "editorialCount": 1,
          "sampleQueries": [
            "airbnb soho london uk",
            "airbnb soho london",
            "air b and b soho london",
            "airbnb london soho area",
            "cheap airbnb soho london",
            "best airbnb soho london"
          ],
          "sampleHeadlines": [
            "The best Airbnbs in London for 2026: from Mayfair luxury to East London warehouses - Red magazine"
          ],
          "sharePct": 25
        },
        {
          "id": "bnb_inns",
          "label": "B&Bs & Pubs with Rooms",
          "shortLabel": "B&Bs / Inns",
          "color": "#fbbf24",
          "ukQueryCount": 9,
          "editorialCount": 2,
          "sampleQueries": [
            "bed and breakfast soho london",
            "breakfast in soho london",
            "london brunch soho",
            "pub accommodation soho london",
            "old pubs in soho london",
            "pub restaurants london"
          ],
          "sampleHeadlines": [
            "“I spent 3 nights in a cupboard-sized London hotel room – even my 6ft 2 boyfriend says it’s a budget winner” - Cosmopolitan",
            "Here's everything you need to know about St Clement, the hot new riverside hotel from Soho House's Nick Jones - Hot Dinners"
          ],
          "sharePct": 12
        },
        {
          "id": "spa_resort",
          "label": "Spa & Resort Stays",
          "shortLabel": "Spa / Resort",
          "color": "#34d399",
          "ukQueryCount": 5,
          "editorialCount": 0,
          "sampleQueries": [
            "spa hotel soho london",
            "luxury hotel soho london",
            "spa hotels near soho london",
            "lumi spa at courthouse hotel soho london",
            "spa hotels 2 hours from london"
          ],
          "sampleHeadlines": [],
          "sharePct": 7
        }
      ],
      "proximityQueries": [
        {
          "seed": "hotels near soho london",
          "suggestions": [
            "hotels near soho london",
            "hotels near soho london uk",
            "accommodation near soho london",
            "best hotels near soho london",
            "cheap hotels near soho london"
          ]
        },
        {
          "seed": "hotels near carnaby street",
          "suggestions": [
            "hotels near carnaby street london",
            "hotels near carnaby street",
            "hotels on carnaby street",
            "cheap hotels near carnaby street",
            "best hotels near carnaby street"
          ]
        },
        {
          "seed": "hotels near oxford circus",
          "suggestions": [
            "hotels near oxford circus",
            "hotels near oxford circus london",
            "hotels near oxford circus station london",
            "hotels near oxford circus station",
            "hotels near oxford circus tube"
          ]
        }
      ],
      "vibePositioning": {
        "top5ActiveVibesAvg": 56,
        "stayLedVibesAvg": 11,
        "gapPts": 45
      }
    },
    "rankedTags": [
      {
        "tagId": "food_drink_finds",
        "label": "Food & Drink Finds",
        "type": "core",
        "category": "food_drink",
        "casScore": 81,
        "breakdown": {
          "search": 100,
          "gemini": 79,
          "editorial": 70,
          "social": 67
        },
        "sourcePattern": {
          "id": "consensus",
          "label": "Multi-Channel Consensus"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "soho london restaurants"
          },
          {
            "source": "google_suggest_uk",
            "text": "soho london restaurants best"
          },
          {
            "source": "google_suggest_uk",
            "text": "soho london restaurants italian"
          },
          {
            "source": "google_suggest_uk",
            "text": "soho london restaurants tripadvisor"
          },
          {
            "source": "google_suggest_uk",
            "text": "soho london restaurants open now"
          }
        ]
      },
      {
        "tagId": "late_night_music",
        "label": "Late-Night Music",
        "type": "core",
        "category": "after_dark_social",
        "casScore": 78,
        "breakdown": {
          "search": 100,
          "gemini": 100,
          "editorial": 5,
          "social": 83
        },
        "sourcePattern": {
          "id": "consensus",
          "label": "Multi-Channel Consensus"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "soho london nightlife"
          },
          {
            "source": "google_suggest_uk",
            "text": "soho london bars with live music"
          },
          {
            "source": "google_suggest_uk",
            "text": "soho london live music"
          },
          {
            "source": "google_suggest_uk",
            "text": "soho london live music bars"
          },
          {
            "source": "google_suggest_uk",
            "text": "soho live music club london"
          }
        ]
      },
      {
        "tagId": "seasonal_walks_views",
        "label": "Seasonal Walks & Views",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 43,
        "breakdown": {
          "search": 58,
          "gemini": 24,
          "editorial": 25,
          "social": 67
        },
        "sourcePattern": {
          "id": "search_led",
          "label": "Search-Led Demand"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "soho london christmas lights"
          },
          {
            "source": "google_suggest_uk",
            "text": "soho london christmas market"
          },
          {
            "source": "google_suggest_uk",
            "text": "soho london christmas lights carnaby street"
          },
          {
            "source": "google_suggest_uk",
            "text": "soho london christmas"
          },
          {
            "source": "google_suggest_uk",
            "text": "soho house london christmas"
          }
        ]
      },
      {
        "tagId": "art_culture",
        "label": "Art & Culture",
        "type": "core",
        "category": "culture_art",
        "casScore": 40,
        "breakdown": {
          "search": 0,
          "gemini": 32,
          "editorial": 100,
          "social": 50
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Soho London for a design-led bout... [contemporary art]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, coffee shops, cocktail ba... [historic]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best live music venues, vinyl shops, jazz c... [historic]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best hidden courtyards, morning quiet spots... [architecture, historic]"
          },
          {
            "source": "Google News UK (Soho Christmas & Culture)",
            "text": "The FOC IT UP! Takeover – Soho Theatre Walthamstow, London - The Reviews Hub"
          }
        ]
      },
      {
        "tagId": "hidden_gems",
        "label": "Hidden Gems",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 37,
        "breakdown": {
          "search": 17,
          "gemini": 38,
          "editorial": 3,
          "social": 100
        },
        "sourcePattern": {
          "id": "social_hype",
          "label": "Social-Led Hype"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "soho london hidden gems"
          },
          {
            "source": "gemini_answer",
            "text": "What is vibing in Soho, London (W1) right now in Decembe... [crowd]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Soho London for a design-led bout... [crowd]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best live music venues, vinyl shops, jazz c... [crowd, hidden gem, hidden gems]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best hidden courtyards, morning quiet spots... [crowd]"
          }
        ]
      },
      {
        "tagId": "great_coffee",
        "label": "Great Coffee",
        "type": "core",
        "category": "food_drink",
        "casScore": 30,
        "breakdown": {
          "search": 25,
          "gemini": 42,
          "editorial": 0,
          "social": 50
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "soho london cafes"
          },
          {
            "source": "google_suggest_uk",
            "text": "soho london coffee shops"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, coffee shops, cocktail ba... [coffee, cafe]"
          },
          {
            "source": "gemini_search_query",
            "text": "best coffee shops Soho London"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best live music venues, vinyl shops, jazz c... [coffee]"
          }
        ]
      },
      {
        "tagId": "hidden_courtyards",
        "label": "Hidden Courtyards",
        "type": "core",
        "category": "makers_retail",
        "casScore": 23,
        "breakdown": {
          "search": 8,
          "gemini": 48,
          "editorial": 0,
          "social": 33
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "soho london hidden gems"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Soho London for a design-led bout... [alley]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best live music venues, vinyl shops, jazz c... [hidden gem, passage]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best hidden courtyards, morning quiet spots... [hidden courtyard, passage, hidden courtyards]"
          },
          {
            "source": "gemini_search_query",
            "text": "best hidden courtyards Soho London W1"
          }
        ]
      },
      {
        "tagId": "parks_green_spaces",
        "label": "Parks & Green Spaces",
        "type": "core",
        "category": "nature_water",
        "casScore": 17,
        "breakdown": {
          "search": 0,
          "gemini": 19,
          "editorial": 5,
          "social": 50
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Soho, London (W1) right now in Decembe... [walk]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, coffee shops, cocktail ba... [park, walk]"
          },
          {
            "source": "Google News UK (Soho Dining & Nightlife)",
            "text": "Professor Green’s Proper Good to open first London restaurant on Soho Street - London Business News"
          },
          {
            "source": "Google News UK (Soho Christmas & Culture)",
            "text": "‘Black Mirror-esque’: Sea of phones at Carnaby Streets Christmas lights switch-on sparks huge backlash - London Evening Standard"
          },
          {
            "source": "social_pulse",
            "text": "[green, walk]"
          }
        ]
      },
      {
        "tagId": "wellness_reset",
        "label": "Wellness & Reset",
        "type": "core",
        "category": "wellness_restore",
        "casScore": 13,
        "breakdown": {
          "search": 0,
          "gemini": 25,
          "editorial": 10,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Soho, London (W1) right now in Decembe... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Soho London for a design-led bout... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, coffee shops, cocktail ba... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best hidden courtyards, morning quiet spots... [spa]"
          },
          {
            "source": "Google News UK (Soho Dining & Nightlife)",
            "text": "Impala Restaurant Soho, London Review: North African heat in an industrial space - Time Out Worldwide"
          }
        ]
      },
      {
        "tagId": "new_noteworthy",
        "label": "New & Noteworthy",
        "type": "pulse",
        "category": "food_drink",
        "casScore": 13,
        "breakdown": {
          "search": 0,
          "gemini": 39,
          "editorial": 5,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_search_query",
            "text": "Soho London new restaurant openings late 2026"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, coffee shops, cocktail ba... [new opening, new openings]"
          },
          {
            "source": "gemini_search_query",
            "text": "new openings Soho London restaurants bars"
          },
          {
            "source": "gemini_search_query",
            "text": "best new restaurants Soho London 2025 2026"
          },
          {
            "source": "Google News UK (Soho Dining & Nightlife)",
            "text": "Gennaro Contaldo is Opening a New Restaurant in Soho - Time Out Worldwide"
          }
        ]
      },
      {
        "tagId": "indie_shops",
        "label": "Indie Shops",
        "type": "core",
        "category": "makers_retail",
        "casScore": 12,
        "breakdown": {
          "search": 0,
          "gemini": 29,
          "editorial": 0,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What are the best live music venues, vinyl shops, jazz c... [independent]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best hidden courtyards, morning quiet spots... [independent, independent shops]"
          },
          {
            "source": "gemini_search_query",
            "text": "quiet morning spots Soho London W1 independent shops"
          },
          {
            "source": "social_pulse",
            "text": "[vintage]"
          }
        ]
      },
      {
        "tagId": "design_led_hotels",
        "label": "Design-Led Hotels",
        "type": "core",
        "category": "stay_sanctuary",
        "casScore": 11,
        "breakdown": {
          "search": 0,
          "gemini": 34,
          "editorial": 3,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Soho London for a design-led bout... [boutique hotel, boutique hotels]"
          },
          {
            "source": "gemini_search_query",
            "text": "quiet boutique hotels Soho London design led"
          },
          {
            "source": "gemini_search_query",
            "text": "best design hotels Soho London quiet sleep boutique"
          },
          {
            "source": "Google News UK (Soho Dining & Nightlife)",
            "text": "7 best hotels in Soho for a perfect London West End stay - CN Traveller"
          }
        ]
      },
      {
        "tagId": "quiet_escapes",
        "label": "Quiet Escapes",
        "type": "core",
        "category": "stay_sanctuary",
        "casScore": 10,
        "breakdown": {
          "search": 0,
          "gemini": 32,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Soho London for a design-led bout... [peaceful, tranquil]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best hidden courtyards, morning quiet spots... [peaceful, tranquil, calm]"
          }
        ]
      },
      {
        "tagId": "popups_supper_clubs",
        "label": "Pop-Ups & Supper Clubs",
        "type": "pulse",
        "category": "after_dark_social",
        "casScore": 7,
        "breakdown": {
          "search": 0,
          "gemini": 0,
          "editorial": 0,
          "social": 33
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "social_pulse",
            "text": "[pop-up]"
          },
          {
            "source": "social_pulse",
            "text": "[pop-up]"
          }
        ]
      },
      {
        "tagId": "festivals_local_markets",
        "label": "Festivals & Local Markets",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 7,
        "breakdown": {
          "search": 17,
          "gemini": 6,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "soho london christmas market"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best hidden courtyards, morning quiet spots... [fair]"
          }
        ]
      },
      {
        "tagId": "whats_on_art_exhibitions",
        "label": "What's On: Art & Exhibitions",
        "type": "pulse",
        "category": "culture_art",
        "casScore": 2,
        "breakdown": {
          "search": 0,
          "gemini": 6,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What are the best live music venues, vinyl shops, jazz c... [event]"
          }
        ]
      },
      {
        "tagId": "slow_mornings",
        "label": "Slow Mornings",
        "type": "core",
        "category": "atmosphere_rhythm",
        "casScore": 0,
        "breakdown": {
          "search": 0,
          "gemini": 0,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": []
      },
      {
        "tagId": "rooftop_sunset_views",
        "label": "Rooftop & Sunset Views",
        "type": "core",
        "category": "after_dark_social",
        "casScore": 0,
        "breakdown": {
          "search": 0,
          "gemini": 0,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": []
      },
      {
        "tagId": "waterfront_riverside",
        "label": "Waterfront & Riverside",
        "type": "core",
        "category": "nature_water",
        "casScore": 0,
        "breakdown": {
          "search": 0,
          "gemini": 0,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": []
      },
      {
        "tagId": "street_art_urban_culture",
        "label": "Street Art & Urban Culture",
        "type": "core",
        "category": "culture_art",
        "casScore": 0,
        "breakdown": {
          "search": 0,
          "gemini": 0,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": []
      }
    ]
  },
  "shoreditch": {
    "auditDate": "2026-12-10",
    "taxonomyVersion": "1.0.0",
    "destination": {
      "id": "shoreditch",
      "name": "Shoreditch, London",
      "postcode": "E1 / E2"
    },
    "weightsApplied": {
      "search": 0.3,
      "gemini": 0.3,
      "editorial": 0.2,
      "social": 0.2
    },
    "layersStatus": {
      "googleSuggestUkCount": 62,
      "gscRowsCount": 0,
      "geminiGroundedRan": true,
      "editorialRssMatches": 93,
      "socialPulseRan": true
    },
    "topCitations": [
      {
        "domain": "onlyshoreditch.com",
        "count": 5
      },
      {
        "domain": "timeout.com",
        "count": 4
      },
      {
        "domain": "londonxlondon.com",
        "count": 2
      },
      {
        "domain": "luxurylondon.co.uk",
        "count": 2
      },
      {
        "domain": "stirworld.com",
        "count": 1
      },
      {
        "domain": "londontheinside.com",
        "count": 1
      },
      {
        "domain": "flolondon.co.uk",
        "count": 1
      },
      {
        "domain": "precious-london.com",
        "count": 1
      },
      {
        "domain": "angelaflanders-perfumer.com",
        "count": 1
      },
      {
        "domain": "restaurantsforkings.com",
        "count": 1
      }
    ],
    "accommodationAudit": {
      "auditedAt": "2026-12-11",
      "methodology": "equal_seed_5v5_search_breadth_plus_unified_rss_share",
      "equalSeedSearch": {
        "seedsPerSide": 5,
        "experienceQueryCount": 36,
        "stayQueryCount": 27,
        "experienceSharePct": 57,
        "staySharePct": 43,
        "sampleExperienceQueries": [
          "shoreditch london things to do",
          "things to do near shoreditch london",
          "things to do in shoreditch london today",
          "best things to do shoreditch london",
          "things to do in shoreditch london for adults"
        ],
        "sampleStayQueries": [
          "shoreditch london hotels",
          "shoreditch london hotels reddit",
          "shoreditch hotels london boutique",
          "shoreditch london accommodation",
          "shoreditch hotel london curio collection by hilton"
        ]
      },
      "unifiedEditorial": {
        "totalArticlesSampled": 60,
        "experienceMatches": 35,
        "stayMatches": 18,
        "experienceSharePct": 66,
        "staySharePct": 34
      },
      "totalUkStayFormatQueries": 61,
      "hotelsSharePct": 31,
      "altStaySharePct": 43,
      "formats": [
        {
          "id": "hotels_boutique",
          "label": "Hotels & Boutique Stays",
          "shortLabel": "Hotels",
          "color": "#38bdf8",
          "ukQueryCount": 19,
          "editorialCount": 48,
          "sampleQueries": [
            "shoreditch london hotels",
            "shoreditch london hotels reddit",
            "shoreditch hotels london boutique",
            "shoreditch london accommodation",
            "shoreditch hotel london curio collection by hilton",
            "shoreditch hotel london curio"
          ],
          "sampleHeadlines": [
            "The definitive guide to London’s best hotels - Time Out Worldwide",
            "The best hotels in Shoreditch that define East London’s vibe - CN Traveller",
            "Aethos chooses Shoreditch for its first London Hotel - CC/magazine"
          ],
          "sharePct": 31
        },
        {
          "id": "airbnb_aparthotels",
          "label": "Airbnb & Aparthotels",
          "shortLabel": "Airbnb / Apt",
          "color": "#fb7185",
          "ukQueryCount": 17,
          "editorialCount": 1,
          "sampleQueries": [
            "airbnb shoreditch london uk",
            "airbnb shoreditch london",
            "cheap airbnb shoreditch london",
            "is airbnb legal in london",
            "london airbnb rules",
            "aparthotel shoreditch london"
          ],
          "sampleHeadlines": [
            "17 of the best Airbnbs in London, including a stay featured in Love Actually - Gourmet Traveller"
          ],
          "sharePct": 28
        },
        {
          "id": "hostels_budget",
          "label": "Hostels & Budget Stays",
          "shortLabel": "Hostels / Budget",
          "color": "#a78bfa",
          "ukQueryCount": 9,
          "editorialCount": 0,
          "sampleQueries": [
            "hostels shoreditch london",
            "is shoreditch a good place to stay in london",
            "lunch in shoreditch london",
            "is shoreditch in london",
            "are hostels safe in london",
            "cheap hotels shoreditch london"
          ],
          "sampleHeadlines": [],
          "sharePct": 15
        },
        {
          "id": "bnb_inns",
          "label": "B&Bs & Pubs with Rooms",
          "shortLabel": "B&Bs / Inns",
          "color": "#fbbf24",
          "ukQueryCount": 9,
          "editorialCount": 1,
          "sampleQueries": [
            "bed and breakfast shoreditch london",
            "brunch in shoreditch london",
            "lunch in shoreditch london",
            "where is shoreditch in london",
            "is shoreditch a good place to stay in london",
            "b&b shoreditch london"
          ],
          "sampleHeadlines": [
            "Mitsu plans to mix the style of an East Tokyo izakaya with an East London vibe, taking over from Nobu Shoreditch - Hot Dinners"
          ],
          "sharePct": 15
        },
        {
          "id": "spa_resort",
          "label": "Spa & Resort Stays",
          "shortLabel": "Spa / Resort",
          "color": "#34d399",
          "ukQueryCount": 7,
          "editorialCount": 0,
          "sampleQueries": [
            "spa hotel london shoreditch",
            "spa hotels near shoreditch london",
            "virgin hotel london shoreditch spa",
            "nobu hotel london shoreditch spa",
            "spa near shoreditch",
            "spa hotels 2 hours from london"
          ],
          "sampleHeadlines": [],
          "sharePct": 11
        }
      ],
      "proximityQueries": [
        {
          "seed": "hotels near brick lane",
          "suggestions": [
            "hotels near brick lane",
            "hotels on brick lane london",
            "hotels on brick lane",
            "accommodation near brick lane",
            "cheap hotels near brick lane"
          ]
        },
        {
          "seed": "hotels near shoreditch high street",
          "suggestions": [
            "hotels near shoreditch high street",
            "hotels near shoreditch high street station",
            "hotels near the strand london",
            "hotels near bond street london",
            "hotels near bond street"
          ]
        },
        {
          "seed": "hotels near old street",
          "suggestions": [
            "hotels near old street",
            "hotels near old street london",
            "hotels near old street station london",
            "hotels near old street station",
            "hotels near old street tube station"
          ]
        }
      ],
      "vibePositioning": {
        "top5ActiveVibesAvg": 58,
        "stayLedVibesAvg": 12,
        "gapPts": 46
      }
    },
    "rankedTags": [
      {
        "tagId": "food_drink_finds",
        "label": "Food & Drink Finds",
        "type": "core",
        "category": "food_drink",
        "casScore": 83,
        "breakdown": {
          "search": 77,
          "gemini": 100,
          "editorial": 100,
          "social": 50
        },
        "sourcePattern": {
          "id": "consensus",
          "label": "Multi-Channel Consensus"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london restaurants"
          },
          {
            "source": "google_suggest_uk",
            "text": "shoreditch restaurants london eater"
          },
          {
            "source": "google_suggest_uk",
            "text": "shoreditch restaurants london reddit"
          },
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london food"
          },
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london food market"
          }
        ]
      },
      {
        "tagId": "festivals_local_markets",
        "label": "Festivals & Local Markets",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 75,
        "breakdown": {
          "search": 100,
          "gemini": 69,
          "editorial": 73,
          "social": 50
        },
        "sourcePattern": {
          "id": "consensus",
          "label": "Multi-Channel Consensus"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london food market"
          },
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london christmas market"
          },
          {
            "source": "google_suggest_uk",
            "text": "columbia road flower market opening times"
          },
          {
            "source": "google_suggest_uk",
            "text": "columbia road flower market photos"
          },
          {
            "source": "google_suggest_uk",
            "text": "columbia road flower market london"
          }
        ]
      },
      {
        "tagId": "rooftop_sunset_views",
        "label": "Rooftop & Sunset Views",
        "type": "core",
        "category": "after_dark_social",
        "casScore": 49,
        "breakdown": {
          "search": 62,
          "gemini": 59,
          "editorial": 30,
          "social": 33
        },
        "sourcePattern": {
          "id": "search_led",
          "label": "Search-Led Demand"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london rooftop bar"
          },
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london rooftop"
          },
          {
            "source": "google_suggest_uk",
            "text": "shoreditch house london rooftop"
          },
          {
            "source": "google_suggest_uk",
            "text": "45 london shoreditch rooftop"
          },
          {
            "source": "google_suggest_uk",
            "text": "aethos london shoreditch rooftop"
          }
        ]
      },
      {
        "tagId": "indie_shops",
        "label": "Indie Shops",
        "type": "core",
        "category": "makers_retail",
        "casScore": 48,
        "breakdown": {
          "search": 0,
          "gemini": 92,
          "editorial": 3,
          "social": 100
        },
        "sourcePattern": {
          "id": "social_hype",
          "label": "Social-Led Hype"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Shoreditch, London (E1/E2) right now i... [independent, vintage, artisan]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best street art corridors, independent shop... [independent, bookshop, vintage]"
          },
          {
            "source": "gemini_search_query",
            "text": "independent shops vintage markets galleries Shoreditch London"
          },
          {
            "source": "gemini_answer",
            "text": "What winter markets, evening listening bars and creative... [independent, vintage, artisan]"
          },
          {
            "source": "Google News UK (Shoreditch Markets & Culture)",
            "text": "Legendary London bookshop Claire de Rouen opens a new Shoreditch space - Wallpaper*"
          }
        ]
      },
      {
        "tagId": "street_art_urban_culture",
        "label": "Street Art & Urban Culture",
        "type": "core",
        "category": "culture_art",
        "casScore": 36,
        "breakdown": {
          "search": 54,
          "gemini": 31,
          "editorial": 0,
          "social": 50
        },
        "sourcePattern": {
          "id": "search_led",
          "label": "Search-Led Demand"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london street art"
          },
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london street art tour"
          },
          {
            "source": "google_suggest_uk",
            "text": "shoreditch street art graffiti london walk"
          },
          {
            "source": "google_suggest_uk",
            "text": "street art london shoreditch map"
          },
          {
            "source": "google_suggest_uk",
            "text": "street art in london locations"
          }
        ]
      },
      {
        "tagId": "seasonal_walks_views",
        "label": "Seasonal Walks & Views",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 31,
        "breakdown": {
          "search": 23,
          "gemini": 61,
          "editorial": 12,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london christmas market"
          },
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london christmas"
          },
          {
            "source": "google_suggest_uk",
            "text": "columbia road flower market christmas"
          },
          {
            "source": "gemini_answer",
            "text": "What is vibing in Shoreditch, London (E1/E2) right now i... [winter, christmas, autumn]"
          },
          {
            "source": "gemini_search_query",
            "text": "Columbia Road Christmas Wednesdays December 2026"
          }
        ]
      },
      {
        "tagId": "art_culture",
        "label": "Art & Culture",
        "type": "core",
        "category": "culture_art",
        "casScore": 27,
        "breakdown": {
          "search": 0,
          "gemini": 87,
          "editorial": 6,
          "social": 0
        },
        "sourcePattern": {
          "id": "ai_curated",
          "label": "AI & Editorial Led"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Shoreditch, London (E1/E2) right now i... [historic]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Shoreditch London for a design-le... [gallery, architecture, contemporary art]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best street art corridors, independent shop... [gallery, historic, contemporary art]"
          },
          {
            "source": "gemini_search_query",
            "text": "independent shops vintage markets galleries Shoreditch London"
          },
          {
            "source": "gemini_answer",
            "text": "What winter markets, evening listening bars and creative... [gallery, museum, historic]"
          }
        ]
      },
      {
        "tagId": "great_coffee",
        "label": "Great Coffee",
        "type": "core",
        "category": "food_drink",
        "casScore": 25,
        "breakdown": {
          "search": 31,
          "gemini": 15,
          "editorial": 6,
          "social": 50
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london coffee"
          },
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london coffee shops"
          },
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london cafe"
          },
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london grind coffee"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, speciality coffee shops, ... [coffee]"
          }
        ]
      },
      {
        "tagId": "hidden_gems",
        "label": "Hidden Gems",
        "type": "pulse",
        "category": "atmosphere_rhythm",
        "casScore": 24,
        "breakdown": {
          "search": 0,
          "gemini": 8,
          "editorial": 6,
          "social": 100
        },
        "sourcePattern": {
          "id": "social_hype",
          "label": "Social-Led Hype"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Shoreditch, London (E1/E2) right now i... [crowd]"
          },
          {
            "source": "Google News UK (Shoreditch Dining & Hotels)",
            "text": "Viral steak restaurant with secret sauce is set to open in Shoreditch - Hackney Gazette"
          },
          {
            "source": "Google News UK (Shoreditch Markets & Culture)",
            "text": "Viral London Bakery Jolene is Coming to Spitalfields This Month - Time Out Worldwide"
          },
          {
            "source": "social_pulse",
            "text": "[tiktok, instagram, viral, crowd]"
          },
          {
            "source": "social_pulse",
            "text": "[tiktok, viral, hidden gem, hidden gems]"
          }
        ]
      },
      {
        "tagId": "whats_on_art_exhibitions",
        "label": "What's On: Art & Exhibitions",
        "type": "pulse",
        "category": "culture_art",
        "casScore": 20,
        "breakdown": {
          "search": 8,
          "gemini": 45,
          "editorial": 3,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "london rooftop events"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, speciality coffee shops, ... [event]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best street art corridors, independent shop... [exhibition]"
          },
          {
            "source": "gemini_answer",
            "text": "What winter markets, evening listening bars and creative... [exhibition, event]"
          },
          {
            "source": "gemini_search_query",
            "text": "Shoreditch listening bars London December 2026 events"
          }
        ]
      },
      {
        "tagId": "wellness_reset",
        "label": "Wellness & Reset",
        "type": "core",
        "category": "wellness_restore",
        "casScore": 19,
        "breakdown": {
          "search": 0,
          "gemini": 40,
          "editorial": 3,
          "social": 33
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Shoreditch, London (E1/E2) right now i... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Shoreditch London for a design-le... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, speciality coffee shops, ... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best street art corridors, independent shop... [spa]"
          },
          {
            "source": "gemini_answer",
            "text": "What winter markets, evening listening bars and creative... [spa]"
          }
        ]
      },
      {
        "tagId": "new_noteworthy",
        "label": "New & Noteworthy",
        "type": "pulse",
        "category": "food_drink",
        "casScore": 19,
        "breakdown": {
          "search": 0,
          "gemini": 59,
          "editorial": 6,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What is vibing in Shoreditch, London (E1/E2) right now i... [new opening, new openings]"
          },
          {
            "source": "gemini_search_query",
            "text": "Shoreditch London new openings late 2025 2026 design"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, speciality coffee shops, ... [new opening, new openings]"
          },
          {
            "source": "gemini_search_query",
            "text": "new openings Shoreditch London restaurants bars"
          },
          {
            "source": "Google News UK (Shoreditch Dining & Hotels)",
            "text": "Borough Market's Roast branches out to Shoreditch for its first new restaurant in over 20 years - Hot Dinners"
          }
        ]
      },
      {
        "tagId": "late_night_music",
        "label": "Late-Night Music",
        "type": "core",
        "category": "after_dark_social",
        "casScore": 18,
        "breakdown": {
          "search": 8,
          "gemini": 37,
          "editorial": 3,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "shoreditch london nightlife"
          },
          {
            "source": "gemini_answer",
            "text": "What winter markets, evening listening bars and creative... [listening bar, vinyl, jazz]"
          },
          {
            "source": "gemini_search_query",
            "text": "Shoreditch listening bars London December 2026 events"
          },
          {
            "source": "Google News UK (Shoreditch Markets & Culture)",
            "text": "Columbia Road's Late Night Christmas Shopping Wednesdays Return For 2026 - Londonist"
          },
          {
            "source": "social_pulse",
            "text": "[vinyl]"
          }
        ]
      },
      {
        "tagId": "design_led_hotels",
        "label": "Design-Led Hotels",
        "type": "core",
        "category": "stay_sanctuary",
        "casScore": 18,
        "breakdown": {
          "search": 0,
          "gemini": 21,
          "editorial": 9,
          "social": 50
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Shoreditch London for a design-le... [boutique hotel]"
          },
          {
            "source": "gemini_search_query",
            "text": "best design led boutique hotels Shoreditch London rooftop"
          },
          {
            "source": "Google News UK (Shoreditch Dining & Hotels)",
            "text": "The best hotels in Shoreditch that define East London’s vibe - CN Traveller"
          },
          {
            "source": "Google News UK (Shoreditch Dining & Hotels)",
            "text": "Mama Shelter London Shoreditch ceases trading after 6 years - Boutique Hotelier"
          },
          {
            "source": "Google News UK (Shoreditch Dining & Hotels)",
            "text": "Roast Shoreditch to mark second restaurant for iconic brand - Boutique Hotelier"
          }
        ]
      },
      {
        "tagId": "parks_green_spaces",
        "label": "Parks & Green Spaces",
        "type": "core",
        "category": "nature_water",
        "casScore": 13,
        "breakdown": {
          "search": 15,
          "gemini": 16,
          "editorial": 3,
          "social": 17
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "google_suggest_uk",
            "text": "shoreditch street art graffiti london walk"
          },
          {
            "source": "google_suggest_uk",
            "text": "columbia road flower market parking"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, speciality coffee shops, ... [green]"
          },
          {
            "source": "gemini_answer",
            "text": "What are the best street art corridors, independent shop... [walk]"
          },
          {
            "source": "Google News UK (Shoreditch Markets & Culture)",
            "text": "London Colour Walk celebrates its ninth anniversary at Old Spitalfields Market - North East Londoner"
          }
        ]
      },
      {
        "tagId": "hidden_courtyards",
        "label": "Hidden Courtyards",
        "type": "core",
        "category": "makers_retail",
        "casScore": 10,
        "breakdown": {
          "search": 0,
          "gemini": 0,
          "editorial": 0,
          "social": 50
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "social_pulse",
            "text": "[alley]"
          },
          {
            "source": "social_pulse",
            "text": "[hidden gem, alley]"
          }
        ]
      },
      {
        "tagId": "quiet_escapes",
        "label": "Quiet Escapes",
        "type": "core",
        "category": "stay_sanctuary",
        "casScore": 5,
        "breakdown": {
          "search": 0,
          "gemini": 16,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "Where should I stay in Shoreditch London for a design-le... [escape, sanctuary]"
          }
        ]
      },
      {
        "tagId": "popups_supper_clubs",
        "label": "Pop-Ups & Supper Clubs",
        "type": "pulse",
        "category": "after_dark_social",
        "casScore": 5,
        "breakdown": {
          "search": 0,
          "gemini": 16,
          "editorial": 3,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, speciality coffee shops, ... [tasting menu]"
          },
          {
            "source": "gemini_answer",
            "text": "What winter markets, evening listening bars and creative... [pop-up]"
          },
          {
            "source": "Google News UK (Shoreditch Markets & Culture)",
            "text": "Glam bot pop-up at Spitalfields Market - London TV"
          }
        ]
      },
      {
        "tagId": "slow_mornings",
        "label": "Slow Mornings",
        "type": "core",
        "category": "atmosphere_rhythm",
        "casScore": 2,
        "breakdown": {
          "search": 0,
          "gemini": 8,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": [
          {
            "source": "gemini_answer",
            "text": "What are the best restaurants, speciality coffee shops, ... [brunch]"
          }
        ]
      },
      {
        "tagId": "waterfront_riverside",
        "label": "Waterfront & Riverside",
        "type": "core",
        "category": "nature_water",
        "casScore": 0,
        "breakdown": {
          "search": 0,
          "gemini": 0,
          "editorial": 0,
          "social": 0
        },
        "sourcePattern": {
          "id": "emerging",
          "label": "Emerging Signal"
        },
        "sampleEvidence": []
      }
    ]
  }
};

export function getCasSnapshot(slug) {
  return ATMOSVIBE_CAS_SNAPSHOTS[slug] || null;
}
