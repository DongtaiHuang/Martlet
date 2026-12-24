# Call tree

Edges: solid = resolved, `?` = guessed by name, `??` = ambiguous, grey = unresolved or library.

| Entry point | Functions | Cut off |
|---|---:|---:|
| [`app/achievements/page.tsx::AchievementsPage`](#appachievementspagetsxachievementspage) | 80 | 30 |
| [`app/api/bixi/route.ts::GET`](#appapibixiroutetsget) | 2 | 0 |
| [`app/api/buses/route.ts::GET`](#appapibusesroutetsget) | 9 | 0 |
| [`app/auth/confirm/route.ts::GET`](#appauthconfirmroutetsget) | 6 | 0 |
| [`app/avatar/page.tsx::AvatarPage`](#appavatarpagetsxavatarpage) | 80 | 13 |
| [`app/board/[id]/page.tsx::BoardPostPage`](#appboardidpagetsxboardpostpage) | 80 | 14 |
| [`app/board/new/page.tsx::NewBoardPostPage`](#appboardnewpagetsxnewboardpostpage) | 70 | 8 |
| [`app/board/page.tsx::BoardPage`](#appboardpagetsxboardpage) | 80 | 13 |
| [`app/brain/page.tsx::BrainPage`](#appbrainpagetsxbrainpage) | 80 | 8 |
| [`app/coin/page.tsx::CoinPage`](#appcoinpagetsxcoinpage) | 80 | 16 |
| [`app/creators/[id]/page.tsx::CreatorPage`](#appcreatorsidpagetsxcreatorpage) | 80 | 13 |
| [`app/creators/edit/page.tsx::EditCreatorPage`](#appcreatorseditpagetsxeditcreatorpage) | 80 | 22 |
| [`app/creators/page.tsx::CreatorsPage`](#appcreatorspagetsxcreatorspage) | 80 | 11 |
| [`app/creators/requests/[id]/page.tsx::RequestPage`](#appcreatorsrequestsidpagetsxrequestpage) | 80 | 14 |
| [`app/creators/requests/page.tsx::RequestsPage`](#appcreatorsrequestspagetsxrequestspage) | 75 | 8 |
| [`app/explore/page.tsx::ExplorePage`](#appexplorepagetsxexplorepage) | 80 | 50 |
| [`app/groups/[id]/page.tsx::GroupPage`](#appgroupsidpagetsxgrouppage) | 80 | 22 |
| [`app/groups/page.tsx::GroupsPage`](#appgroupspagetsxgroupspage) | 78 | 8 |
| [`app/guide/links/page.tsx::LinksPage`](#appguidelinkspagetsxlinkspage) | 70 | 8 |
| [`app/guide/page.tsx::GuidePage`](#appguidepagetsxguidepage) | 70 | 8 |
| [`app/landmarks/[id]/page.tsx::LandmarkPage`](#applandmarksidpagetsxlandmarkpage) | 80 | 26 |
| [`app/landmarks/page.tsx::LandmarksPage`](#applandmarkspagetsxlandmarkspage) | 80 | 22 |
| [`app/layout.tsx::RootLayout`](#applayouttsxrootlayout) | 69 | 0 |
| [`app/login/page.tsx::LoginPage`](#apploginpagetsxloginpage) | 60 | 11 |
| [`app/marketplace/[id]/page.tsx::ListingPage`](#appmarketplaceidpagetsxlistingpage) | 80 | 35 |
| [`app/marketplace/new/page.tsx::NewListingPage`](#appmarketplacenewpagetsxnewlistingpage) | 72 | 8 |
| [`app/marketplace/page.tsx::MarketplacePage`](#appmarketplacepagetsxmarketplacepage) | 80 | 11 |
| [`app/markets/[id]/page.tsx::MarketPage`](#appmarketsidpagetsxmarketpage) | 80 | 15 |
| [`app/markets/new/page.tsx::NewMarketPage`](#appmarketsnewpagetsxnewmarketpage) | 71 | 8 |
| [`app/markets/page.tsx::MarketsPage`](#appmarketspagetsxmarketspage) | 80 | 9 |
| [`app/markets/review/page.tsx::ReviewMarketsPage`](#appmarketsreviewpagetsxreviewmarketspage) | 74 | 8 |
| [`app/meetups/[id]/edit/page.tsx::EditMeetupPage`](#appmeetupsideditpagetsxeditmeetuppage) | 80 | 42 |
| [`app/meetups/[id]/page.tsx::MeetupDetailsPage`](#appmeetupsidpagetsxmeetupdetailspage) | 80 | 50 |
| [`app/meetups/new/page.tsx::CreateMeetupPage`](#appmeetupsnewpagetsxcreatemeetuppage) | 80 | 34 |
| [`app/meetups/page.tsx::MeetupsPage`](#appmeetupspagetsxmeetupspage) | 80 | 82 |
| [`app/moderation/page.tsx::ModerationPage`](#appmoderationpagetsxmoderationpage) | 80 | 12 |
| [`app/montreal/page.tsx::MontrealPage`](#appmontrealpagetsxmontrealpage) | 80 | 15 |
| [`app/news/page.tsx::NewsPage`](#appnewspagetsxnewspage) | 78 | 8 |
| [`app/notifications/page.tsx::NotificationsPage`](#appnotificationspagetsxnotificationspage) | 71 | 8 |
| [`app/page.tsx::Home`](#apppagetsxhome) | 1 | 0 |
| [`app/places/[id]/page.tsx::PlacePage`](#appplacesidpagetsxplacepage) | 80 | 29 |
| [`app/places/page.tsx::PlacesPage`](#appplacespagetsxplacespage) | 80 | 23 |
| [`app/play/blackjack/layout.tsx::BlackjackLayout`](#appplayblackjacklayouttsxblackjacklayout) | 22 | 0 |
| [`app/play/blackjack/page.tsx::BlackjackPage`](#appplayblackjackpagetsxblackjackpage) | 80 | 26 |
| [`app/play/blackjack/tables/[id]/page.tsx::TablePage`](#appplayblackjacktablesidpagetsxtablepage) | 80 | 33 |
| [`app/play/blackjack/tables/page.tsx::TablesPage`](#appplayblackjacktablespagetsxtablespage) | 71 | 8 |
| [`app/play/drift/page.tsx::DriftPage`](#appplaydriftpagetsxdriftpage) | 80 | 73 |
| [`app/play/page.tsx::PlayPage`](#appplaypagetsxplaypage) | 80 | 15 |
| [`app/play/reso/page.tsx::ResoGuessPage`](#appplayresopagetsxresoguesspage) | 80 | 15 |
| [`app/play/skies/page.tsx::SkiesPage`](#appplayskiespagetsxskiespage) | 80 | 21 |
| [`app/profile/page.tsx::ProfilePage`](#appprofilepagetsxprofilepage) | 80 | 20 |
| [`app/progress/page.tsx::ProgressPage`](#appprogresspagetsxprogresspage) | 80 | 53 |
| [`app/reso/page.tsx::ResoPage`](#appresopagetsxresopage) | 80 | 14 |
| [`app/signup/page.tsx::SignupPage`](#appsignuppagetsxsignuppage) | 60 | 11 |
| [`app/study-rooms/page.tsx::StudyRoomsPage`](#appstudy-roomspagetsxstudyroomspage) | 68 | 8 |

## `app/achievements/page.tsx::AchievementsPage`

80 functions, 127 calls, 30 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/achievements/page.tsx"]
    n0["AchievementsPage<br/><small>app/achievements/page.tsx:32</small>"]
    n1["load<br/><small>app/achievements/page.tsx:18</small>"]
  end
  subgraph g1["components/achievements/AchievementGrid.tsx"]
    n2["AchievementGrid<br/><small>components/achievements/AchievementGrid.tsx:34</small>"]
    n11["Card<br/><small>components/achievements/AchievementGrid.tsx:10</small>"]
  end
  subgraph g2["components/achievements/EarnActivity.tsx"]
    n3["EarnActivity<br/><small>components/achievements/EarnActivity.tsx:11</small>"]
  end
  subgraph g3["components/achievements/MartletTale.tsx"]
    n4["MartletTale<br/><small>components/achievements/MartletTale.tsx:31</small>"]
  end
  subgraph g4["components/layout/MartletNav.tsx"]
    n5["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g5["lib/activity-achievements.ts"]
    n6["activityProgress<br/><small>lib/activity-achievements.ts:103</small>"]
    n7["satisfiedActivityAchievements<br/><small>lib/activity-achievements.ts:96</small>"]
    n21["landmarkSetCounts<br/><small>lib/activity-achievements.ts:52</small>"]
    n56["landmarkSetCounts.count<br/><small>lib/activity-achievements.ts:53</small>"]
  end
  subgraph g6["lib/activity-counts.ts"]
    n8["loadActivityCounts<br/><small>lib/activity-counts.ts:19</small>"]
  end
  subgraph g7["lib/supabase/env.ts"]
    n9["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n30["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g8["lib/achievements.ts"]
    n10["listMyAchievements<br/><small>lib/achievements.ts:29</small>"]
    n32["AchievementsNotSetUpError.constructor<br/><small>lib/achievements.ts:14</small>"]
    n33["isMissingTable<br/><small>lib/achievements.ts:21</small>"]
    n34["sessionUserId<br/><small>lib/achievements.ts:23</small>"]
    n79["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g9["components/achievements/useEarned.ts"]
    n12["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n37["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g10["components/achievements/earn.ts"]
    n13["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n39["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n40["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n41["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g11["components/auth/AuthStatus.tsx"]
    n14["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g12["components/layout/AccountMenu.tsx"]
    n15["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n43["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g13["components/layout/MartletNavLinks.tsx"]
    n16["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n46["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n47["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g14["components/layout/ThemeSwitch.tsx"]
    n17["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g15["components/notifications/NotificationBell.tsx"]
    n18["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g16["lib/board.ts"]
    n19["isModerator<br/><small>lib/board.ts:163</small>"]
    n55["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g17["lib/supabase/auth.ts"]
    n20["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g18["lib/creators.ts"]
    n22["getMyCreator<br/><small>lib/creators.ts:118</small>"]
    n23["listMyRequests<br/><small>lib/creators.ts:133</small>"]
    n57["getCreator<br/><small>lib/creators.ts:105</small>"]
    n58["session<br/><small>lib/creators.ts:49</small>"]
    n59["toRequests<br/><small>lib/creators.ts:123</small>"]
  end
  subgraph g19["lib/landmarks.ts"]
    n24["listLandmarks<br/><small>lib/landmarks.ts:96</small>"]
    n60["currentUserId<br/><small>lib/landmarks.ts:58</small>"]
    n61["unlockCounts<br/><small>lib/landmarks.ts:63</small>"]
  end
  subgraph g20["lib/marketplace.ts"]
    n25["listListings<br/><small>lib/marketplace.ts:65</small>"]
    n65["session<br/><small>lib/marketplace.ts:40</small>"]
    n66["toListings<br/><small>lib/marketplace.ts:49</small>"]
  end
  subgraph g21["lib/meetups.ts"]
    n26["listMeetups<br/><small>lib/meetups.ts:123</small>"]
    n68["currentUserId<br/><small>lib/meetups.ts:72</small>"]
    n69["guestMeetups<br/><small>lib/meetups.ts:115</small>"]
    n70["toSummary<br/><small>lib/meetups.ts:98</small>"]
    n71["userReactions<br/><small>lib/meetups.ts:78</small>"]
  end
  subgraph g22["lib/places.ts"]
    n27["listMySuggestions<br/><small>lib/places.ts:94</small>"]
    n28["listPlaces<br/><small>lib/places.ts:42</small>"]
    n73["client<br/><small>lib/places.ts:35</small>"]
  end
  subgraph g23["lib/trends.ts"]
    n29["listTrends<br/><small>lib/trends.ts:77</small>"]
    n76["databaseError<br/><small>lib/trends.ts:63</small>"]
    n77["trendClient<br/><small>lib/trends.ts:43</small>"]
    n78["trendDiagnostic<br/><small>lib/trends.ts:54</small>"]
  end
  subgraph g24["lib/achievement-catalog.ts"]
    n31["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g25["lib/supabase/server.ts"]
    n35["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g26["components/achievements/AchievementIcon.tsx"]
    n36["AchievementIcon<br/><small>components/achievements/AchievementIcon.tsx:3</small>"]
  end
  subgraph g27["app/achievements/actions.ts"]
    n38["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g28["components/auth/SignOutButton.tsx"]
    n42["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g29["components/layout/useMenu.ts"]
    n44["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g30["lib/useColorMode.ts"]
    n45["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n49["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n50["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n51["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
  end
  subgraph g31["components/layout/MoreNavItem.tsx"]
    n48["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
  end
  subgraph g32["components/meetups/PhotoPurge.tsx"]
    n52["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g33["lib/notifications.ts"]
    n53["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n54["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
  end
  subgraph g34["lib/mock-landmarks.ts"]
    n62["getMockLandmarks<br/><small>lib/mock-landmarks.ts:7</small>"]
  end
  subgraph g35["lib/blocks.ts"]
    n63["blockedIds<br/><small>lib/blocks.ts:38</small>"]
    n64["inList<br/><small>lib/blocks.ts:45</small>"]
  end
  subgraph g36["lib/mock-listings.ts"]
    n67["getMockListings<br/><small>lib/mock-listings.ts:15</small>"]
  end
  subgraph g37["lib/mock-meetups.ts"]
    n72["getMockMeetups<br/><small>lib/mock-meetups.ts:38</small>"]
  end
  subgraph g38["lib/place-kinds.ts"]
    n74["isPlaceKind<br/><small>lib/place-kinds.ts:14</small>"]
  end
  subgraph g39["lib/mock-trends.ts"]
    n75["mockTrendList<br/><small>lib/mock-trends.ts:89</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n0 --> n9
  n1 --> n10
  n2 --> n11
  n2 --> n12
  n3 --> n13
  n4 --> n12
  n5 --> n14
  n5 --> n15
  n5 --> n16
  n5 --> n17
  n5 --> n18
  n5 --> n19
  n5 --> n20
  n5 --> n9
  n8 --> n21
  n8 --> n22
  n8 --> n23
  n8 --> n24
  n8 --> n25
  n8 --> n26
  n8 --> n27
  n8 --> n28
  n8 --> n20
  n8 --> n9
  n8 --> n29
  n9 --> n30
  n10 --> n31
  n10 --> n32
  n10 --> n33
  n10 --> n34
  n10 --> n9
  n10 --> n35
  n11 --> n36
  n12 --> n37
  n13 --> n38
  n13 --> n39
  n13 --> n40
  n13 --> n41
  n13 --> n31
  n14 --> n42
  n14 --> n9
  n15 --> n12
  n15 --> n43
  n15 --> n44
  n15 --> n45
  n16 --> n46
  n16 --> n47
  n16 --> n48
  n17 --> n49
  n17 --> n50
  n17 --> n45
  n17 --> n51
  n18 --> n52
  n18 --> n53
  n18 --> n54
  n18 --> n9
  n19 --> n55
  n20 --> n30
  n20 --> n35
  n21 --> n56
  n22 --> n57
  n22 --> n58
  n23 --> n58
  n23 --> n59
  n24 --> n60
  n24 --> n61
  n24 --> n62
  n24 --> n9
  n24 --> n35
  n25 --> n63
  n25 --> n64
  n25 --> n65
  n25 --> n66
  n25 --> n67
  n25 --> n9
  n26 --> n68
  n26 --> n69
  n26 --> n70
  n26 --> n71
  n26 --> n72
  n26 --> n9
  n26 --> n35
  n27 --> n73
  n27 --> n9
  n28 --> n74
  n28 --> n73
  n28 --> n9
  n29 --> n75
  n29 --> n9
  n29 --> n76
  n29 --> n77
  n29 --> n78
  n35 --> n30
  n37 --> n31
  n38 --> n31
  n38 --> n79
  n45 --> n13
  n48 --> n44
  n51 --> n13
  n53 --> n9
  n54 --> n9
  n55 --> n9
  n55 --> n35
  n57 --> n58
  n57 --> n9
  n58 --> n9
  n58 --> n35
  n65 --> n9
  n65 --> n35
  n69 --> n70
  n73 --> n35
  n76 --> n78
  n77 --> n9
  n77 --> n35
  n77 --> n78
  n79 --> n33
  n79 --> n34
  n79 --> n9
  n79 --> n35
  t0["+2 more"]:::faint
  n45 -.- t0
  t1["+1 more"]:::faint
  n48 -.- t1
  t2["+4 more"]:::faint
  n50 -.- t2
  t3["+1 more"]:::faint
  n51 -.- t3
  t4["+4 more"]:::faint
  n52 -.- t4
  t5["+2 more"]:::faint
  n53 -.- t5
  t6["+2 more"]:::faint
  n54 -.- t6
  t7["+3 more"]:::faint
  n57 -.- t7
  t8["+1 more"]:::faint
  n59 -.- t8
  t9["+3 more"]:::faint
  n66 -.- t9
  t10["+1 more"]:::faint
  n67 -.- t10
  t11["+2 more"]:::faint
  n70 -.- t11
  t12["+1 more"]:::faint
  n72 -.- t12
  t13["+1 more"]:::faint
  n76 -.- t13
  t14["+2 more"]:::faint
  n77 -.- t14
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/api/bixi/route.ts::GET`

2 functions, 1 calls

```mermaid
flowchart LR
  subgraph g0["app/api/bixi/route.ts"]
    n0["GET<br/><small>app/api/bixi/route.ts:9</small>"]
  end
  subgraph g1["lib/transit.ts"]
    n1["parseBixi<br/><small>lib/transit.ts:65</small>"]
  end
  n0 --> n1
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/api/buses/route.ts::GET`

9 functions, 11 calls

```mermaid
flowchart LR
  subgraph g0["app/api/buses/route.ts"]
    n0["GET<br/><small>app/api/buses/route.ts:7</small>"]
  end
  subgraph g1["lib/stm-buses.ts"]
    n1["parseBusFeed<br/><small>lib/stm-buses.ts:69</small>"]
    n2["bytes<br/><small>lib/stm-buses.ts:48</small>"]
    n3["fields<br/><small>lib/stm-buses.ts:17</small>"]
    n4["inMontreal<br/><small>lib/stm-buses.ts:12</small>"]
    n5["round<br/><small>lib/stm-buses.ts:93</small>"]
    n6["text<br/><small>lib/stm-buses.ts:47</small>"]
    n7["vehiclePosition<br/><small>lib/stm-buses.ts:50</small>"]
    n8["fields.varint<br/><small>lib/stm-buses.ts:19</small>"]
  end
  n0 --> n1
  n1 --> n2
  n1 --> n3
  n1 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n3 --> n8
  n7 --> n2
  n7 --> n3
  n7 --> n6
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/auth/confirm/route.ts::GET`

6 functions, 8 calls

```mermaid
flowchart LR
  subgraph g0["app/auth/confirm/route.ts"]
    n0["GET<br/><small>app/auth/confirm/route.ts:9</small>"]
    n1["GET.fail<br/><small>app/auth/confirm/route.ts:18</small>"]
    n2["GET.redirectTo<br/><small>app/auth/confirm/route.ts:12</small>"]
  end
  subgraph g1["lib/supabase/env.ts"]
    n3["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g2["lib/supabase/redirect.ts"]
    n4["safeRedirectPath<br/><small>lib/supabase/redirect.ts:4</small>"]
  end
  subgraph g3["lib/supabase/server.ts"]
    n5["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n1 --> n2
  n2 --> n4
  n5 --> n3
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/avatar/page.tsx::AvatarPage`

80 functions, 109 calls, 13 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/avatar/page.tsx"]
    n0["AvatarPage<br/><small>app/avatar/page.tsx:8</small>"]
  end
  subgraph g1["components/avatar/AvatarStudio.tsx"]
    n1["AvatarStudio<br/><small>components/avatar/AvatarStudio.tsx:25</small>"]
    n4["AvatarStudio.chip<br/><small>components/avatar/AvatarStudio.tsx:77</small>"]
    n5["AvatarStudio.choosePlumage<br/><small>components/avatar/AvatarStudio.tsx:55</small>"]
    n6["AvatarStudio.recordClip<br/><small>components/avatar/AvatarStudio.tsx:72</small>"]
    n7["AvatarStudio.toggle<br/><small>components/avatar/AvatarStudio.tsx:60</small>"]
    n23["AvatarStudio.remember<br/><small>components/avatar/AvatarStudio.tsx:51</small>"]
  end
  subgraph g2["components/layout/MartletNav.tsx"]
    n2["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g3["lib/avatar.ts"]
    n3["getAvatarProgress<br/><small>lib/avatar.ts:9</small>"]
  end
  subgraph g4["components/avatar/items.ts"]
    n8["pinCount<br/><small>components/avatar/items.ts:31</small>"]
    n9["total<br/><small>components/avatar/items.ts:4</small>"]
  end
  subgraph g5["components/avatar/look.ts"]
    n10["readLook<br/><small>components/avatar/look.ts:30</small>"]
    n11["saveLook<br/><small>components/avatar/look.ts:34</small>"]
    n24["parseLook<br/><small>components/avatar/look.ts:12</small>"]
  end
  subgraph g6["components/avatar3d/Martlet3D.tsx"]
    n12["Martlet3D<br/><small>components/avatar3d/Martlet3D.tsx:258</small>"]
    n26["Bird<br/><small>components/avatar3d/Martlet3D.tsx:63</small>"]
    n43["Mat<br/><small>components/avatar3d/Martlet3D.tsx:16</small>"]
    n44["useOrbit<br/><small>components/avatar3d/Martlet3D.tsx:21</small>"]
  end
  subgraph g7["components/avatar3d/useFaceTracker.ts"]
    n13["useFaceTracker<br/><small>components/avatar3d/useFaceTracker.ts:68</small>"]
  end
  subgraph g8["components/auth/AuthStatus.tsx"]
    n14["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g9["components/layout/AccountMenu.tsx"]
    n15["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n29["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g10["components/layout/MartletNavLinks.tsx"]
    n16["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n32["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n33["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g11["components/layout/ThemeSwitch.tsx"]
    n17["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g12["components/notifications/NotificationBell.tsx"]
    n18["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g13["lib/board.ts"]
    n19["isModerator<br/><small>lib/board.ts:163</small>"]
    n41["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g14["lib/supabase/auth.ts"]
    n20["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n76["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g15["lib/supabase/env.ts"]
    n21["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n42["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g16["lib/supabase/server.ts"]
    n22["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g17["components/avatar/MartletAvatar.tsx"]
    n25["MartletAvatar<br/><small>components/avatar/MartletAvatar.tsx:7</small>"]
  end
  subgraph g18["components/auth/SignOutButton.tsx"]
    n27["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g19["components/achievements/useEarned.ts"]
    n28["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n47["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g20["components/layout/useMenu.ts"]
    n30["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g21["lib/useColorMode.ts"]
    n31["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n35["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n36["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n37["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n49["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n50["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n54["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n66["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g22["components/layout/MoreNavItem.tsx"]
    n34["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n51["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n67["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g23["components/meetups/PhotoPurge.tsx"]
    n38["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g24["lib/notifications.ts"]
    n39["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n40["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n59["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n60["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n74["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g25["components/avatar3d/face.ts"]
    n45["fromRow<br/><small>components/avatar3d/face.ts:23</small>"]
  end
  subgraph g26["components/pixel/pixel3d.ts"]
    n46["toonGradient<br/><small>components/pixel/pixel3d.ts:21</small>"]
  end
  subgraph g27["components/achievements/earn.ts"]
    n48["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n63["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n64["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n65["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g28["lib/custom-theme.ts"]
    n52["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n53["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n68["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n69["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n79["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
  end
  subgraph g29["app/creators/actions.ts"]
    n55["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g30["app/marketplace/actions.ts"]
    n56["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g31["app/meetups/[id]/photo-actions.ts"]
    n57["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g32["components/trends/actions.ts"]
    n58["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g33["lib/achievement-catalog.ts"]
    n61["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g34["app/achievements/actions.ts"]
    n62["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g35["lib/creators.ts"]
    n70["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g36["lib/marketplace.ts"]
    n71["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
  end
  subgraph g37["lib/meetup-photos.ts"]
    n72["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
  end
  subgraph g38["lib/trends.ts"]
    n73["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g39["lib/meetups.ts"]
    n75["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g40["lib/achievements.ts"]
    n77["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g41["lib/contrast.ts"]
    n78["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n1 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n1 --> n11
  n1 --> n12
  n1 --> n13
  n2 --> n14
  n2 --> n15
  n2 --> n16
  n2 --> n17
  n2 --> n18
  n2 --> n19
  n2 --> n20
  n2 --> n21
  n3 --> n20
  n3 --> n21
  n3 --> n22
  n5 --> n23
  n7 --> n23
  n10 --> n24
  n12 --> n25
  n12 --> n26
  n14 --> n27
  n14 --> n21
  n15 --> n28
  n15 --> n29
  n15 --> n30
  n15 --> n31
  n16 --> n32
  n16 --> n33
  n16 --> n34
  n17 --> n35
  n17 --> n36
  n17 --> n31
  n17 --> n37
  n18 --> n38
  n18 --> n39
  n18 --> n40
  n18 --> n21
  n19 --> n41
  n20 --> n42
  n20 --> n22
  n21 --> n42
  n22 --> n42
  n23 --> n11
  n26 --> n43
  n26 --> n44
  n26 --> n45
  n26 --> n46
  n28 --> n47
  n31 --> n48
  n31 --> n49
  n31 --> n50
  n34 --> n51
  n34 --> n30
  n36 --> n52
  n36 --> n53
  n36 --> n49
  n36 --> n54
  n37 --> n48
  n37 --> n49
  n38 --> n55
  n38 --> n56
  n38 --> n57
  n38 --> n58
  n39 --> n59
  n39 --> n60
  n39 --> n21
  n40 --> n59
  n40 --> n60
  n40 --> n21
  n41 --> n21
  n41 --> n22
  n43 --> n46
  n47 --> n61
  n48 --> n62
  n48 --> n63
  n48 --> n64
  n48 --> n65
  n48 --> n61
  n50 --> n66
  n51 --> n67
  n52 --> n68
  n52 --> n69
  n55 --> n70
  n56 --> n71
  n57 --> n72
  n58 --> n73
  n59 --> n74
  n60 --> n75
  n60 --> n76
  n60 --> n21
  n60 --> n22
  n62 --> n61
  n62 --> n77
  n68 --> n78
  n69 --> n79
  n73 --> n21
  n73 --> n22
  n77 --> n21
  n77 --> n22
  n79 --> n78
  t0["+5 more"]:::faint
  n69 -.- t0
  t1["+1 more"]:::faint
  n70 -.- t1
  t2["+1 more"]:::faint
  n71 -.- t2
  t3["+1 more"]:::faint
  n72 -.- t3
  t4["+2 more"]:::faint
  n77 -.- t4
  t5["+1 more"]:::faint
  n78 -.- t5
  t6["+2 more"]:::faint
  n79 -.- t6
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/board/[id]/page.tsx::BoardPostPage`

80 functions, 113 calls, 14 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/board/[id]/page.tsx"]
    n0["BoardPostPage<br/><small>app/board/[id]/page.tsx:15</small>"]
    n1["when<br/><small>app/board/[id]/page.tsx:13</small>"]
  end
  subgraph g1["components/board/BoardControls.tsx"]
    n2["AcceptButton<br/><small>components/board/BoardControls.tsx:107</small>"]
    n3["CommentForm<br/><small>components/board/BoardControls.tsx:93</small>"]
    n4["RemoveButton<br/><small>components/board/BoardControls.tsx:117</small>"]
    n5["ReportButton<br/><small>components/board/BoardControls.tsx:38</small>"]
    n14["VoteButton<br/><small>components/board/BoardControls.tsx:12</small>"]
  end
  subgraph g2["components/board/PostCard.tsx"]
    n6["PostCard<br/><small>components/board/PostCard.tsx:10</small>"]
    n15["when<br/><small>components/board/PostCard.tsx:7</small>"]
  end
  subgraph g3["components/layout/MartletNav.tsx"]
    n7["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g4["lib/board.ts"]
    n8["getBoardPost<br/><small>lib/board.ts:86</small>"]
    n21["isModerator<br/><small>lib/board.ts:163</small>"]
    n25["first<br/><small>lib/board.ts:35</small>"]
    n26["session<br/><small>lib/board.ts:37</small>"]
    n27["toPosts<br/><small>lib/board.ts:45</small>"]
    n28["acceptBoardAnswer<br/><small>lib/board.ts:143</small>"]
    n32["removeMyBoardContent<br/><small>lib/board.ts:149</small>"]
    n35["reportContent<br/><small>lib/board.ts:155</small>"]
    n52["rpcError<br/><small>lib/board.ts:105</small>"]
  end
  subgraph g5["app/board/actions.ts"]
    n9["acceptAction<br/><small>app/board/actions.ts:72</small>"]
    n11["removeAction<br/><small>app/board/actions.ts:78</small>"]
    n12["blockAction<br/><small>app/board/actions.ts:98</small>"]
    n13["reportAction<br/><small>app/board/actions.ts:86</small>"]
    n33["friendly<br/><small>app/board/actions.ts:17</small>"]
  end
  subgraph g6["components/game/drift/engine.ts"]
    n10["DriftEngine.reset<br/><small>components/game/drift/engine.ts:26</small>"]
    n29["DriftEngine.release<br/><small>components/game/drift/engine.ts:43</small>"]
  end
  subgraph g7["components/auth/AuthStatus.tsx"]
    n16["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g8["components/layout/AccountMenu.tsx"]
    n17["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n38["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g9["components/layout/MartletNavLinks.tsx"]
    n18["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n41["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n42["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g10["components/layout/ThemeSwitch.tsx"]
    n19["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g11["components/notifications/NotificationBell.tsx"]
    n20["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g12["lib/supabase/auth.ts"]
    n22["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n53["requireUser<br/><small>lib/supabase/auth.ts:43</small>"]
    n68["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g13["lib/supabase/env.ts"]
    n23["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n50["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g14["lib/blocks.ts"]
    n24["blockedIds<br/><small>lib/blocks.ts:38</small>"]
    n34["blockAuthor<br/><small>lib/blocks.ts:13</small>"]
  end
  subgraph g15["lib/drift.ts"]
    n30["newScore<br/><small>lib/drift.ts:76</small>"]
    n31["startingCar<br/><small>lib/drift.ts:146</small>"]
  end
  subgraph g16["components/auth/SignOutButton.tsx"]
    n36["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g17["components/achievements/useEarned.ts"]
    n37["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n54["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g18["components/layout/useMenu.ts"]
    n39["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g19["lib/useColorMode.ts"]
    n40["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n44["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n45["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n46["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n56["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n57["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n61["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n74["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g20["components/layout/MoreNavItem.tsx"]
    n43["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n58["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n75["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g21["components/meetups/PhotoPurge.tsx"]
    n47["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g22["lib/notifications.ts"]
    n48["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n49["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n66["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n67["notificationClient<br/><small>lib/notifications.ts:31</small>"]
  end
  subgraph g23["lib/supabase/server.ts"]
    n51["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g24["components/achievements/earn.ts"]
    n55["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n71["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n72["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n73["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g25["lib/custom-theme.ts"]
    n59["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n60["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n76["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n77["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
  end
  subgraph g26["app/creators/actions.ts"]
    n62["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g27["app/marketplace/actions.ts"]
    n63["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g28["app/meetups/[id]/photo-actions.ts"]
    n64["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g29["components/trends/actions.ts"]
    n65["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g30["lib/achievement-catalog.ts"]
    n69["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g31["app/achievements/actions.ts"]
    n70["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g32["lib/creators.ts"]
    n78["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g33["lib/marketplace.ts"]
    n79["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n2 --> n9
  n3 -.->|?| n10
  n4 --> n11
  n5 --> n12
  n5 --> n13
  n6 --> n5
  n6 --> n14
  n6 --> n15
  n7 --> n16
  n7 --> n17
  n7 --> n18
  n7 --> n19
  n7 --> n20
  n7 --> n21
  n7 --> n22
  n7 --> n23
  n8 --> n24
  n8 --> n25
  n8 --> n26
  n8 --> n27
  n9 --> n28
  n10 --> n29
  n10 --> n30
  n10 --> n31
  n11 --> n32
  n12 --> n33
  n12 --> n34
  n13 --> n33
  n13 --> n35
  n16 --> n36
  n16 --> n23
  n17 --> n37
  n17 --> n38
  n17 --> n39
  n17 --> n40
  n18 --> n41
  n18 --> n42
  n18 --> n43
  n19 --> n44
  n19 --> n45
  n19 --> n40
  n19 --> n46
  n20 --> n47
  n20 --> n48
  n20 --> n49
  n20 --> n23
  n21 --> n26
  n22 --> n50
  n22 --> n51
  n23 --> n50
  n26 --> n23
  n26 --> n51
  n27 --> n25
  n28 --> n52
  n28 --> n53
  n28 --> n51
  n32 --> n52
  n32 --> n53
  n32 --> n51
  n34 --> n53
  n34 --> n51
  n35 --> n52
  n35 --> n53
  n35 --> n51
  n37 --> n54
  n40 --> n55
  n40 --> n56
  n40 --> n57
  n43 --> n58
  n43 --> n39
  n45 --> n59
  n45 --> n60
  n45 --> n56
  n45 --> n61
  n46 --> n55
  n46 --> n56
  n47 --> n62
  n47 --> n63
  n47 --> n64
  n47 --> n65
  n48 --> n66
  n48 --> n67
  n48 --> n23
  n49 --> n66
  n49 --> n67
  n49 --> n23
  n51 --> n50
  n53 --> n68
  n53 --> n22
  n54 --> n69
  n55 --> n70
  n55 --> n71
  n55 --> n72
  n55 --> n73
  n55 --> n69
  n57 --> n74
  n58 --> n75
  n59 --> n76
  n59 --> n77
  n62 --> n78
  n63 --> n79
  n67 --> n68
  n67 --> n23
  n67 --> n51
  n70 --> n69
  t0["+1 more"]:::faint
  n64 -.- t0
  t1["+1 more"]:::faint
  n65 -.- t1
  t2["+1 more"]:::faint
  n66 -.- t2
  t3["+1 more"]:::faint
  n67 -.- t3
  t4["+1 more"]:::faint
  n70 -.- t4
  t5["+1 more"]:::faint
  n76 -.- t5
  t6["+6 more"]:::faint
  n77 -.- t6
  t7["+1 more"]:::faint
  n78 -.- t7
  t8["+1 more"]:::faint
  n79 -.- t8
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/board/new/page.tsx::NewBoardPostPage`

70 functions, 105 calls, 8 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/board/new/page.tsx"]
    n0["NewBoardPostPage<br/><small>app/board/new/page.tsx:10</small>"]
  end
  subgraph g1["components/board/NewPostForm.tsx"]
    n1["NewPostForm<br/><small>components/board/NewPostForm.tsx:13</small>"]
  end
  subgraph g2["components/layout/MartletNav.tsx"]
    n2["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g3["components/forms/FilePreview.tsx"]
    n3["FilePreview<br/><small>components/forms/FilePreview.tsx:10</small>"]
  end
  subgraph g4["components/auth/AuthStatus.tsx"]
    n4["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g5["components/layout/AccountMenu.tsx"]
    n5["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n14["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g6["components/layout/MartletNavLinks.tsx"]
    n6["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n17["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n18["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g7["components/layout/ThemeSwitch.tsx"]
    n7["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g8["components/notifications/NotificationBell.tsx"]
    n8["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g9["lib/board.ts"]
    n9["isModerator<br/><small>lib/board.ts:163</small>"]
    n26["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g10["lib/supabase/auth.ts"]
    n10["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n58["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g11["lib/supabase/env.ts"]
    n11["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n27["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g12["components/auth/SignOutButton.tsx"]
    n12["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g13["components/achievements/useEarned.ts"]
    n13["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n29["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g14["components/layout/useMenu.ts"]
    n15["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g15["lib/useColorMode.ts"]
    n16["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n20["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n21["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n22["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n31["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n32["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n36["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n48["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g16["components/layout/MoreNavItem.tsx"]
    n19["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n33["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n49["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g17["components/meetups/PhotoPurge.tsx"]
    n23["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g18["lib/notifications.ts"]
    n24["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n25["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n41["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n42["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n56["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g19["lib/supabase/server.ts"]
    n28["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g20["components/achievements/earn.ts"]
    n30["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n45["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n46["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n47["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g21["lib/custom-theme.ts"]
    n34["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n35["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n50["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n51["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n61["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n62["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n63["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n64["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n65["mix<br/><small>lib/custom-theme.ts:40</small>"]
    n66["shiftLightness<br/><small>lib/custom-theme.ts:68</small>"]
  end
  subgraph g22["app/creators/actions.ts"]
    n37["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g23["app/marketplace/actions.ts"]
    n38["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g24["app/meetups/[id]/photo-actions.ts"]
    n39["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g25["components/trends/actions.ts"]
    n40["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g26["lib/achievement-catalog.ts"]
    n43["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g27["app/achievements/actions.ts"]
    n44["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g28["lib/creators.ts"]
    n52["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
    n67["session<br/><small>lib/creators.ts:49</small>"]
  end
  subgraph g29["lib/marketplace.ts"]
    n53["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
    n68["session<br/><small>lib/marketplace.ts:40</small>"]
  end
  subgraph g30["lib/meetup-photos.ts"]
    n54["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
    n69["session<br/><small>lib/meetup-photos.ts:28</small>"]
  end
  subgraph g31["lib/trends.ts"]
    n55["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g32["lib/meetups.ts"]
    n57["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g33["lib/achievements.ts"]
    n59["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g34["lib/contrast.ts"]
    n60["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n1 --> n3
  n2 --> n4
  n2 --> n5
  n2 --> n6
  n2 --> n7
  n2 --> n8
  n2 --> n9
  n2 --> n10
  n2 --> n11
  n4 --> n12
  n4 --> n11
  n5 --> n13
  n5 --> n14
  n5 --> n15
  n5 --> n16
  n6 --> n17
  n6 --> n18
  n6 --> n19
  n7 --> n20
  n7 --> n21
  n7 --> n16
  n7 --> n22
  n8 --> n23
  n8 --> n24
  n8 --> n25
  n8 --> n11
  n9 --> n26
  n10 --> n27
  n10 --> n28
  n11 --> n27
  n13 --> n29
  n16 --> n30
  n16 --> n31
  n16 --> n32
  n19 --> n33
  n19 --> n15
  n21 --> n34
  n21 --> n35
  n21 --> n31
  n21 --> n36
  n22 --> n30
  n22 --> n31
  n23 --> n37
  n23 --> n38
  n23 --> n39
  n23 --> n40
  n24 --> n41
  n24 --> n42
  n24 --> n11
  n25 --> n41
  n25 --> n42
  n25 --> n11
  n26 --> n11
  n26 --> n28
  n28 --> n27
  n29 --> n43
  n30 --> n44
  n30 --> n45
  n30 --> n46
  n30 --> n47
  n30 --> n43
  n32 --> n48
  n33 --> n49
  n34 --> n50
  n34 --> n51
  n37 --> n52
  n38 --> n53
  n39 --> n54
  n40 --> n55
  n41 --> n56
  n42 --> n57
  n42 --> n58
  n42 --> n11
  n42 --> n28
  n44 --> n43
  n44 --> n59
  n50 --> n60
  n51 --> n61
  n51 --> n62
  n51 --> n63
  n51 --> n64
  n51 --> n65
  n51 --> n66
  n52 --> n67
  n53 --> n68
  n54 --> n69
  n55 --> n11
  n55 --> n28
  n59 --> n11
  n59 --> n28
  n61 --> n60
  n61 --> n64
  n61 --> n66
  n62 --> n65
  n63 --> n64
  n63 --> n65
  n64 --> n66
  n67 --> n11
  n67 --> n28
  n68 --> n11
  n68 --> n28
  n69 --> n11
  n69 --> n28
  t0["+2 more"]:::faint
  n59 -.- t0
  t1["+1 more"]:::faint
  n60 -.- t1
  t2["+1 more"]:::faint
  n64 -.- t2
  t3["+2 more"]:::faint
  n65 -.- t3
  t4["+2 more"]:::faint
  n66 -.- t4
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/board/page.tsx::BoardPage`

80 functions, 111 calls, 13 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/board/page.tsx"]
    n0["BoardPage<br/><small>app/board/page.tsx:14</small>"]
    n1["BoardPage.href<br/><small>app/board/page.tsx:19</small>"]
    n2["chip<br/><small>app/board/page.tsx:12</small>"]
  end
  subgraph g1["components/board/PostCard.tsx"]
    n3["PostCard<br/><small>components/board/PostCard.tsx:10</small>"]
    n9["when<br/><small>components/board/PostCard.tsx:7</small>"]
  end
  subgraph g2["components/layout/MartletNav.tsx"]
    n4["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g3["lib/board.ts"]
    n5["isModerator<br/><small>lib/board.ts:163</small>"]
    n6["listBoardPosts<br/><small>lib/board.ts:67</small>"]
    n17["session<br/><small>lib/board.ts:37</small>"]
    n20["listBoardPosts.hot<br/><small>lib/board.ts:80</small>"]
    n21["toPosts<br/><small>lib/board.ts:45</small>"]
    n40["first<br/><small>lib/board.ts:35</small>"]
    n43["reportContent<br/><small>lib/board.ts:155</small>"]
    n59["rpcError<br/><small>lib/board.ts:105</small>"]
  end
  subgraph g4["components/board/BoardControls.tsx"]
    n7["ReportButton<br/><small>components/board/BoardControls.tsx:38</small>"]
    n8["VoteButton<br/><small>components/board/BoardControls.tsx:12</small>"]
  end
  subgraph g5["components/auth/AuthStatus.tsx"]
    n10["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g6["components/layout/AccountMenu.tsx"]
    n11["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n26["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g7["components/layout/MartletNavLinks.tsx"]
    n12["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n29["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n30["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g8["components/layout/ThemeSwitch.tsx"]
    n13["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g9["components/notifications/NotificationBell.tsx"]
    n14["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g10["lib/supabase/auth.ts"]
    n15["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n58["requireUser<br/><small>lib/supabase/auth.ts:43</small>"]
    n75["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g11["lib/supabase/env.ts"]
    n16["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n38["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g12["lib/blocks.ts"]
    n18["blockedIds<br/><small>lib/blocks.ts:38</small>"]
    n19["inList<br/><small>lib/blocks.ts:45</small>"]
    n42["blockAuthor<br/><small>lib/blocks.ts:13</small>"]
  end
  subgraph g13["app/board/actions.ts"]
    n22["blockAction<br/><small>app/board/actions.ts:98</small>"]
    n23["reportAction<br/><small>app/board/actions.ts:86</small>"]
    n41["friendly<br/><small>app/board/actions.ts:17</small>"]
  end
  subgraph g14["components/auth/SignOutButton.tsx"]
    n24["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g15["components/achievements/useEarned.ts"]
    n25["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n44["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g16["components/layout/useMenu.ts"]
    n27["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g17["lib/useColorMode.ts"]
    n28["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n32["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n33["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n34["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n46["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n47["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n51["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n65["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g18["components/layout/MoreNavItem.tsx"]
    n31["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n48["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n66["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g19["components/meetups/PhotoPurge.tsx"]
    n35["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g20["lib/notifications.ts"]
    n36["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n37["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n56["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n57["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n73["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g21["lib/supabase/server.ts"]
    n39["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g22["components/achievements/earn.ts"]
    n45["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n62["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n63["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n64["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g23["lib/custom-theme.ts"]
    n49["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n50["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n67["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n68["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n78["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n79["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
  end
  subgraph g24["app/creators/actions.ts"]
    n52["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g25["app/marketplace/actions.ts"]
    n53["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g26["app/meetups/[id]/photo-actions.ts"]
    n54["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g27["components/trends/actions.ts"]
    n55["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g28["lib/achievement-catalog.ts"]
    n60["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g29["app/achievements/actions.ts"]
    n61["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g30["lib/creators.ts"]
    n69["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g31["lib/marketplace.ts"]
    n70["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
  end
  subgraph g32["lib/meetup-photos.ts"]
    n71["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
  end
  subgraph g33["lib/trends.ts"]
    n72["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g34["lib/meetups.ts"]
    n74["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g35["lib/achievements.ts"]
    n76["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g36["lib/contrast.ts"]
    n77["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n3 --> n7
  n3 --> n8
  n3 --> n9
  n4 --> n10
  n4 --> n11
  n4 --> n12
  n4 --> n13
  n4 --> n14
  n4 --> n5
  n4 --> n15
  n4 --> n16
  n5 --> n17
  n6 --> n18
  n6 --> n19
  n6 --> n20
  n6 --> n17
  n6 --> n21
  n7 --> n22
  n7 --> n23
  n10 --> n24
  n10 --> n16
  n11 --> n25
  n11 --> n26
  n11 --> n27
  n11 --> n28
  n12 --> n29
  n12 --> n30
  n12 --> n31
  n13 --> n32
  n13 --> n33
  n13 --> n28
  n13 --> n34
  n14 --> n35
  n14 --> n36
  n14 --> n37
  n14 --> n16
  n15 --> n38
  n15 --> n39
  n16 --> n38
  n17 --> n16
  n17 --> n39
  n21 --> n40
  n22 --> n41
  n22 --> n42
  n23 --> n41
  n23 --> n43
  n25 --> n44
  n28 --> n45
  n28 --> n46
  n28 --> n47
  n31 --> n48
  n31 --> n27
  n33 --> n49
  n33 --> n50
  n33 --> n46
  n33 --> n51
  n34 --> n45
  n34 --> n46
  n35 --> n52
  n35 --> n53
  n35 --> n54
  n35 --> n55
  n36 --> n56
  n36 --> n57
  n36 --> n16
  n37 --> n56
  n37 --> n57
  n37 --> n16
  n39 --> n38
  n42 --> n58
  n42 --> n39
  n43 --> n59
  n43 --> n58
  n43 --> n39
  n44 --> n60
  n45 --> n61
  n45 --> n62
  n45 --> n63
  n45 --> n64
  n45 --> n60
  n47 --> n65
  n48 --> n66
  n49 --> n67
  n49 --> n68
  n52 --> n69
  n53 --> n70
  n54 --> n71
  n55 --> n72
  n56 --> n73
  n57 --> n74
  n57 --> n75
  n57 --> n16
  n57 --> n39
  n58 --> n75
  n58 --> n15
  n61 --> n60
  n61 --> n76
  n67 --> n77
  n68 --> n78
  n68 --> n79
  n72 --> n16
  n72 --> n39
  n76 --> n16
  n76 --> n39
  n78 --> n77
  t0["+4 more"]:::faint
  n68 -.- t0
  t1["+1 more"]:::faint
  n69 -.- t1
  t2["+1 more"]:::faint
  n70 -.- t2
  t3["+1 more"]:::faint
  n71 -.- t3
  t4["+2 more"]:::faint
  n76 -.- t4
  t5["+1 more"]:::faint
  n77 -.- t5
  t6["+2 more"]:::faint
  n78 -.- t6
  t7["+1 more"]:::faint
  n79 -.- t7
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/brain/page.tsx::BrainPage`

80 functions, 116 calls, 8 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/brain/page.tsx"]
    n0["BrainPage<br/><small>app/brain/page.tsx:13</small>"]
  end
  subgraph g1["components/brain/BrainChecklist.tsx"]
    n1["BrainChecklist<br/><small>components/brain/BrainChecklist.tsx:27</small>"]
    n6["BrainChecklist.toggle<br/><small>components/brain/BrainChecklist.tsx:32</small>"]
  end
  subgraph g2["components/brain/GameLink.tsx"]
    n2["GameLink<br/><small>components/brain/GameLink.tsx:8</small>"]
  end
  subgraph g3["components/layout/MartletNav.tsx"]
    n3["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g4["lib/brain.ts"]
    n4["brainSet<br/><small>lib/brain.ts:100</small>"]
    n5["brainWeek<br/><small>lib/brain.ts:106</small>"]
    n7["parseTicks<br/><small>lib/brain.ts:120</small>"]
    n8["isInternal<br/><small>lib/brain.ts:115</small>"]
    n17["toSet<br/><small>lib/brain.ts:89</small>"]
    n19["serializeTicks<br/><small>lib/brain.ts:130</small>"]
    n20["toggleTick<br/><small>lib/brain.ts:131</small>"]
    n38["setGame<br/><small>lib/brain.ts:85</small>"]
  end
  subgraph g5["components/auth/AuthStatus.tsx"]
    n9["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g6["components/layout/AccountMenu.tsx"]
    n10["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n23["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g7["components/layout/MartletNavLinks.tsx"]
    n11["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n26["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n27["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g8["components/layout/ThemeSwitch.tsx"]
    n12["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g9["components/notifications/NotificationBell.tsx"]
    n13["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g10["lib/board.ts"]
    n14["isModerator<br/><small>lib/board.ts:163</small>"]
    n35["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g11["lib/supabase/auth.ts"]
    n15["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n68["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g12["lib/supabase/env.ts"]
    n16["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n36["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g13["lib/daily.ts"]
    n18["montrealDayNumber<br/><small>lib/daily.ts:41</small>"]
  end
  subgraph g14["components/auth/SignOutButton.tsx"]
    n21["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g15["components/achievements/useEarned.ts"]
    n22["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n39["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g16["components/layout/useMenu.ts"]
    n24["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g17["lib/useColorMode.ts"]
    n25["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n29["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n30["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n31["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n41["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n42["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n46["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n58["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g18["components/layout/MoreNavItem.tsx"]
    n28["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n43["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n59["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g19["components/meetups/PhotoPurge.tsx"]
    n32["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g20["lib/notifications.ts"]
    n33["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n34["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n51["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n52["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n66["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g21["lib/supabase/server.ts"]
    n37["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g22["components/achievements/earn.ts"]
    n40["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n55["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n56["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n57["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g23["lib/custom-theme.ts"]
    n44["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n45["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n60["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n61["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n71["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n72["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n73["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n74["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n75["mix<br/><small>lib/custom-theme.ts:40</small>"]
    n76["shiftLightness<br/><small>lib/custom-theme.ts:68</small>"]
  end
  subgraph g24["app/creators/actions.ts"]
    n47["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g25["app/marketplace/actions.ts"]
    n48["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g26["app/meetups/[id]/photo-actions.ts"]
    n49["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g27["components/trends/actions.ts"]
    n50["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g28["lib/achievement-catalog.ts"]
    n53["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g29["app/achievements/actions.ts"]
    n54["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g30["lib/creators.ts"]
    n62["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
    n77["session<br/><small>lib/creators.ts:49</small>"]
  end
  subgraph g31["lib/marketplace.ts"]
    n63["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
    n78["session<br/><small>lib/marketplace.ts:40</small>"]
  end
  subgraph g32["lib/meetup-photos.ts"]
    n64["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
    n79["session<br/><small>lib/meetup-photos.ts:28</small>"]
  end
  subgraph g33["lib/trends.ts"]
    n65["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g34["lib/meetups.ts"]
    n67["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g35["lib/achievements.ts"]
    n69["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g36["lib/contrast.ts"]
    n70["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n1 --> n6
  n1 --> n2
  n1 --> n7
  n2 --> n8
  n3 --> n9
  n3 --> n10
  n3 --> n11
  n3 --> n12
  n3 --> n13
  n3 --> n14
  n3 --> n15
  n3 --> n16
  n4 --> n17
  n4 --> n18
  n6 --> n19
  n6 --> n20
  n9 --> n21
  n9 --> n16
  n10 --> n22
  n10 --> n23
  n10 --> n24
  n10 --> n25
  n11 --> n26
  n11 --> n27
  n11 --> n28
  n12 --> n29
  n12 --> n30
  n12 --> n25
  n12 --> n31
  n13 --> n32
  n13 --> n33
  n13 --> n34
  n13 --> n16
  n14 --> n35
  n15 --> n36
  n15 --> n37
  n16 --> n36
  n17 --> n38
  n22 --> n39
  n25 --> n40
  n25 --> n41
  n25 --> n42
  n28 --> n43
  n28 --> n24
  n30 --> n44
  n30 --> n45
  n30 --> n41
  n30 --> n46
  n31 --> n40
  n31 --> n41
  n32 --> n47
  n32 --> n48
  n32 --> n49
  n32 --> n50
  n33 --> n51
  n33 --> n52
  n33 --> n16
  n34 --> n51
  n34 --> n52
  n34 --> n16
  n35 --> n16
  n35 --> n37
  n37 --> n36
  n39 --> n53
  n40 --> n54
  n40 --> n55
  n40 --> n56
  n40 --> n57
  n40 --> n53
  n42 --> n58
  n43 --> n59
  n44 --> n60
  n44 --> n61
  n47 --> n62
  n48 --> n63
  n49 --> n64
  n50 --> n65
  n51 --> n66
  n52 --> n67
  n52 --> n68
  n52 --> n16
  n52 --> n37
  n54 --> n53
  n54 --> n69
  n60 --> n70
  n61 --> n71
  n61 --> n72
  n61 --> n73
  n61 --> n74
  n61 --> n75
  n61 --> n76
  n62 --> n77
  n63 --> n78
  n64 --> n79
  n65 --> n16
  n65 --> n37
  n69 --> n16
  n69 --> n37
  n71 --> n70
  n71 --> n74
  n71 --> n76
  n72 --> n75
  n73 --> n74
  n73 --> n75
  n74 --> n76
  n77 --> n16
  n77 --> n37
  n78 --> n16
  n78 --> n37
  n79 --> n16
  n79 --> n37
  t0["+2 more"]:::faint
  n69 -.- t0
  t1["+1 more"]:::faint
  n70 -.- t1
  t2["+1 more"]:::faint
  n74 -.- t2
  t3["+2 more"]:::faint
  n75 -.- t3
  t4["+2 more"]:::faint
  n76 -.- t4
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/coin/page.tsx::CoinPage`

80 functions, 111 calls, 16 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/coin/page.tsx"]
    n0["CoinPage<br/><small>app/coin/page.tsx:11</small>"]
  end
  subgraph g1["components/coin/CoinDashboard.tsx"]
    n1["CoinDashboard<br/><small>components/coin/CoinDashboard.tsx:18</small>"]
    n5["CoinDashboard.changeRange<br/><small>components/coin/CoinDashboard.tsx:35</small>"]
    n6["CoinDashboard.seg<br/><small>components/coin/CoinDashboard.tsx:63</small>"]
    n7["CoinDashboard.submit<br/><small>components/coin/CoinDashboard.tsx:56</small>"]
    n8["allCoins<br/><small>components/coin/CoinDashboard.tsx:15</small>"]
    n9["signed<br/><small>components/coin/CoinDashboard.tsx:13</small>"]
  end
  subgraph g2["components/layout/MartletNav.tsx"]
    n2["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g3["lib/martlet-coin.ts"]
    n3["getCoinSnapshot<br/><small>lib/martlet-coin.ts:15</small>"]
    n24["getCoinSnapshot.num<br/><small>lib/martlet-coin.ts:26</small>"]
    n51["tradeCoin<br/><small>lib/martlet-coin.ts:49</small>"]
    n67["rpcError<br/><small>lib/martlet-coin.ts:41</small>"]
  end
  subgraph g4["app/coin/actions.ts"]
    n4["coinSnapshotAction<br/><small>app/coin/actions.ts:17</small>"]
    n27["tradeCoinAction<br/><small>app/coin/actions.ts:23</small>"]
    n50["friendly<br/><small>app/coin/actions.ts:10</small>"]
  end
  subgraph g5["components/coin/PriceChart.tsx"]
    n10["PriceChart<br/><small>components/coin/PriceChart.tsx:30</small>"]
    n28["PriceChart.pick<br/><small>components/coin/PriceChart.tsx:58</small>"]
    n29["PriceChart.x<br/><small>components/coin/PriceChart.tsx:52</small>"]
    n30["PriceChart.y<br/><small>components/coin/PriceChart.tsx:53</small>"]
    n31["ticks<br/><small>components/coin/PriceChart.tsx:15</small>"]
    n32["when<br/><small>components/coin/PriceChart.tsx:9</small>"]
  end
  subgraph g6["lib/martlet-coin-types.ts"]
    n11["coinsForPoints<br/><small>lib/martlet-coin-types.ts:23</small>"]
    n12["fillPrice<br/><small>lib/martlet-coin-types.ts:22</small>"]
    n13["formatCoins<br/><small>lib/martlet-coin-types.ts:26</small>"]
    n14["formatPrice<br/><small>lib/martlet-coin-types.ts:30</small>"]
    n15["pointsForCoins<br/><small>lib/martlet-coin-types.ts:24</small>"]
  end
  subgraph g7["components/auth/AuthStatus.tsx"]
    n16["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g8["components/layout/AccountMenu.tsx"]
    n17["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n35["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g9["components/layout/MartletNavLinks.tsx"]
    n18["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n38["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n39["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g10["components/layout/ThemeSwitch.tsx"]
    n19["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g11["components/notifications/NotificationBell.tsx"]
    n20["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g12["lib/board.ts"]
    n21["isModerator<br/><small>lib/board.ts:163</small>"]
    n47["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g13["lib/supabase/auth.ts"]
    n22["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n68["requireUser<br/><small>lib/supabase/auth.ts:43</small>"]
  end
  subgraph g14["lib/supabase/env.ts"]
    n23["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n48["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g15["lib/mock-coin.ts"]
    n25["mockCoinSnapshot<br/><small>lib/mock-coin.ts:22</small>"]
    n49["series<br/><small>lib/mock-coin.ts:9</small>"]
    n66["series.rand<br/><small>lib/mock-coin.ts:11</small>"]
  end
  subgraph g16["lib/supabase/server.ts"]
    n26["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g17["components/auth/SignOutButton.tsx"]
    n33["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g18["components/achievements/useEarned.ts"]
    n34["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n52["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g19["components/layout/useMenu.ts"]
    n36["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g20["lib/useColorMode.ts"]
    n37["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n41["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n42["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n43["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n54["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n55["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n59["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n74["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g21["components/layout/MoreNavItem.tsx"]
    n40["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n56["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n75["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g22["components/meetups/PhotoPurge.tsx"]
    n44["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g23["lib/notifications.ts"]
    n45["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n46["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n64["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n65["notificationClient<br/><small>lib/notifications.ts:31</small>"]
  end
  subgraph g24["components/achievements/earn.ts"]
    n53["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n71["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n72["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n73["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g25["lib/custom-theme.ts"]
    n57["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n58["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n76["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n77["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
  end
  subgraph g26["app/creators/actions.ts"]
    n60["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g27["app/marketplace/actions.ts"]
    n61["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g28["app/meetups/[id]/photo-actions.ts"]
    n62["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g29["components/trends/actions.ts"]
    n63["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g30["lib/achievement-catalog.ts"]
    n69["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g31["app/achievements/actions.ts"]
    n70["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g32["lib/creators.ts"]
    n78["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g33["lib/marketplace.ts"]
    n79["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n1 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n1 --> n11
  n1 --> n12
  n1 --> n13
  n1 --> n14
  n1 --> n15
  n2 --> n16
  n2 --> n17
  n2 --> n18
  n2 --> n19
  n2 --> n20
  n2 --> n21
  n2 --> n22
  n2 --> n23
  n3 --> n24
  n3 --> n25
  n3 --> n23
  n3 --> n26
  n4 --> n3
  n5 --> n4
  n7 --> n27
  n7 --> n8
  n10 --> n28
  n10 --> n29
  n10 --> n30
  n10 --> n31
  n10 --> n32
  n10 --> n14
  n11 --> n12
  n15 --> n12
  n16 --> n33
  n16 --> n23
  n17 --> n34
  n17 --> n35
  n17 --> n36
  n17 --> n37
  n18 --> n38
  n18 --> n39
  n18 --> n40
  n19 --> n41
  n19 --> n42
  n19 --> n37
  n19 --> n43
  n20 --> n44
  n20 --> n45
  n20 --> n46
  n20 --> n23
  n21 --> n47
  n22 --> n48
  n22 --> n26
  n23 --> n48
  n25 --> n49
  n26 --> n48
  n27 --> n4
  n27 --> n50
  n27 --> n13
  n27 --> n51
  n34 --> n52
  n37 --> n53
  n37 --> n54
  n37 --> n55
  n40 --> n56
  n40 --> n36
  n42 --> n57
  n42 --> n58
  n42 --> n54
  n42 --> n59
  n43 --> n53
  n43 --> n54
  n44 --> n60
  n44 --> n61
  n44 --> n62
  n44 --> n63
  n45 --> n64
  n45 --> n65
  n45 --> n23
  n46 --> n64
  n46 --> n65
  n46 --> n23
  n47 --> n23
  n47 --> n26
  n49 --> n66
  n51 --> n67
  n51 --> n68
  n51 --> n23
  n51 --> n26
  n52 --> n69
  n53 --> n70
  n53 --> n71
  n53 --> n72
  n53 --> n73
  n53 --> n69
  n55 --> n74
  n56 --> n75
  n57 --> n76
  n57 --> n77
  n60 --> n78
  n61 --> n79
  n65 --> n23
  n65 --> n26
  n68 --> n22
  n70 --> n69
  t0["+1 more"]:::faint
  n62 -.- t0
  t1["+1 more"]:::faint
  n63 -.- t1
  t2["+1 more"]:::faint
  n64 -.- t2
  t3["+2 more"]:::faint
  n65 -.- t3
  t4["+1 more"]:::faint
  n68 -.- t4
  t5["+1 more"]:::faint
  n70 -.- t5
  t6["+1 more"]:::faint
  n76 -.- t6
  t7["+6 more"]:::faint
  n77 -.- t7
  t8["+1 more"]:::faint
  n78 -.- t8
  t9["+1 more"]:::faint
  n79 -.- t9
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/creators/[id]/page.tsx::CreatorPage`

80 functions, 110 calls, 13 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/creators/[id]/page.tsx"]
    n0["CreatorPage<br/><small>app/creators/[id]/page.tsx:22</small>"]
    n1["montrealToday<br/><small>app/creators/[id]/page.tsx:20</small>"]
  end
  subgraph g1["components/board/BoardControls.tsx"]
    n2["ReportButton<br/><small>components/board/BoardControls.tsx:38</small>"]
  end
  subgraph g2["components/creators/CreatorAvatar.tsx"]
    n3["CreatorAvatar<br/><small>components/creators/CreatorAvatar.tsx:7</small>"]
  end
  subgraph g3["components/creators/CreatorCard.tsx"]
    n4["DisciplineChips<br/><small>components/creators/CreatorCard.tsx:6</small>"]
  end
  subgraph g4["components/creators/RequestControls.tsx"]
    n5["RequestForm<br/><small>components/creators/RequestControls.tsx:15</small>"]
  end
  subgraph g5["components/layout/MartletNav.tsx"]
    n6["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g6["lib/creator-catalog.ts"]
    n7["linkLabel<br/><small>lib/creator-catalog.ts:41</small>"]
  end
  subgraph g7["lib/creators.ts"]
    n8["getCreator<br/><small>lib/creators.ts:105</small>"]
    n9["isCreatorPreview<br/><small>lib/creators.ts:47</small>"]
    n22["session<br/><small>lib/creators.ts:49</small>"]
    n23["signed<br/><small>lib/creators.ts:58</small>"]
    n24["toCreator<br/><small>lib/creators.ts:65</small>"]
    n47["photoPath<br/><small>lib/creators.ts:39</small>"]
    n48["filePath<br/><small>lib/creators.ts:45</small>"]
    n49["nameOf<br/><small>lib/creators.ts:44</small>"]
    n68["first<br/><small>lib/creators.ts:43</small>"]
    n79["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g8["app/board/actions.ts"]
    n10["blockAction<br/><small>app/board/actions.ts:98</small>"]
    n11["reportAction<br/><small>app/board/actions.ts:86</small>"]
    n26["friendly<br/><small>app/board/actions.ts:17</small>"]
  end
  subgraph g9["components/map/popup-bird.ts"]
    n12["birdColor<br/><small>components/map/popup-bird.ts:22</small>"]
    n13["birdSvg<br/><small>components/map/popup-bird.ts:68</small>"]
    n29["shade<br/><small>components/map/popup-bird.ts:29</small>"]
    n53["shade.ch<br/><small>components/map/popup-bird.ts:31</small>"]
  end
  subgraph g10["components/auth/AuthStatus.tsx"]
    n14["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g11["components/layout/AccountMenu.tsx"]
    n15["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n32["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g12["components/layout/MartletNavLinks.tsx"]
    n16["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n35["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n36["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g13["components/layout/ThemeSwitch.tsx"]
    n17["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g14["components/notifications/NotificationBell.tsx"]
    n18["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g15["lib/board.ts"]
    n19["isModerator<br/><small>lib/board.ts:163</small>"]
    n28["reportContent<br/><small>lib/board.ts:155</small>"]
    n44["session<br/><small>lib/board.ts:37</small>"]
    n52["rpcError<br/><small>lib/board.ts:105</small>"]
  end
  subgraph g16["lib/supabase/auth.ts"]
    n20["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n51["requireUser<br/><small>lib/supabase/auth.ts:43</small>"]
    n69["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g17["lib/supabase/env.ts"]
    n21["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n45["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g18["lib/mock-creators.ts"]
    n25["getMockCreators<br/><small>lib/mock-creators.ts:13</small>"]
    n50["sample<br/><small>lib/mock-creators.ts:6</small>"]
  end
  subgraph g19["lib/blocks.ts"]
    n27["blockAuthor<br/><small>lib/blocks.ts:13</small>"]
  end
  subgraph g20["components/auth/SignOutButton.tsx"]
    n30["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g21["components/achievements/useEarned.ts"]
    n31["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n54["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g22["components/layout/useMenu.ts"]
    n33["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g23["lib/useColorMode.ts"]
    n34["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n38["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n39["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n40["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n56["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n57["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n61["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n75["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g24["components/layout/MoreNavItem.tsx"]
    n37["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n58["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n76["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g25["components/meetups/PhotoPurge.tsx"]
    n41["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g26["lib/notifications.ts"]
    n42["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n43["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n66["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n67["notificationClient<br/><small>lib/notifications.ts:31</small>"]
  end
  subgraph g27["lib/supabase/server.ts"]
    n46["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g28["components/achievements/earn.ts"]
    n55["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n72["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n73["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n74["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g29["lib/custom-theme.ts"]
    n59["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n60["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n77["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n78["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
  end
  subgraph g30["app/creators/actions.ts"]
    n62["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g31["app/marketplace/actions.ts"]
    n63["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g32["app/meetups/[id]/photo-actions.ts"]
    n64["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g33["components/trends/actions.ts"]
    n65["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g34["lib/achievement-catalog.ts"]
    n70["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g35["app/achievements/actions.ts"]
    n71["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n0 --> n9
  n2 --> n10
  n2 --> n11
  n3 --> n12
  n3 --> n13
  n6 --> n14
  n6 --> n15
  n6 --> n16
  n6 --> n17
  n6 --> n18
  n6 --> n19
  n6 --> n20
  n6 --> n21
  n8 --> n22
  n8 --> n23
  n8 --> n24
  n8 --> n25
  n8 --> n21
  n9 --> n21
  n10 --> n26
  n10 --> n27
  n11 --> n26
  n11 --> n28
  n13 --> n29
  n14 --> n30
  n14 --> n21
  n15 --> n31
  n15 --> n32
  n15 --> n33
  n15 --> n34
  n16 --> n35
  n16 --> n36
  n16 --> n37
  n17 --> n38
  n17 --> n39
  n17 --> n34
  n17 --> n40
  n18 --> n41
  n18 --> n42
  n18 --> n43
  n18 --> n21
  n19 --> n44
  n20 --> n45
  n20 --> n46
  n21 --> n45
  n22 --> n21
  n22 --> n46
  n23 --> n47
  n24 --> n48
  n24 --> n49
  n24 --> n47
  n25 --> n50
  n27 --> n51
  n27 --> n46
  n28 --> n52
  n28 --> n51
  n28 --> n46
  n29 --> n53
  n31 --> n54
  n34 --> n55
  n34 --> n56
  n34 --> n57
  n37 --> n58
  n37 --> n33
  n39 --> n59
  n39 --> n60
  n39 --> n56
  n39 --> n61
  n40 --> n55
  n40 --> n56
  n41 --> n62
  n41 --> n63
  n41 --> n64
  n41 --> n65
  n42 --> n66
  n42 --> n67
  n42 --> n21
  n43 --> n66
  n43 --> n67
  n43 --> n21
  n44 --> n21
  n44 --> n46
  n46 --> n45
  n49 --> n68
  n51 --> n69
  n51 --> n20
  n54 --> n70
  n55 --> n71
  n55 --> n72
  n55 --> n73
  n55 --> n74
  n55 --> n70
  n57 --> n75
  n58 --> n76
  n59 --> n77
  n59 --> n78
  n62 --> n79
  n67 --> n69
  n67 --> n21
  n67 --> n46
  n71 --> n70
  n79 --> n22
  t0["+1 more"]:::faint
  n63 -.- t0
  t1["+1 more"]:::faint
  n64 -.- t1
  t2["+1 more"]:::faint
  n65 -.- t2
  t3["+1 more"]:::faint
  n66 -.- t3
  t4["+1 more"]:::faint
  n67 -.- t4
  t5["+1 more"]:::faint
  n71 -.- t5
  t6["+1 more"]:::faint
  n77 -.- t6
  t7["+6 more"]:::faint
  n78 -.- t7
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/creators/edit/page.tsx::EditCreatorPage`

80 functions, 113 calls, 22 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/creators/edit/page.tsx"]
    n0["EditCreatorPage<br/><small>app/creators/edit/page.tsx:14</small>"]
  end
  subgraph g1["components/creators/CreatorProfileForm.tsx"]
    n1["CreatorProfileForm<br/><small>components/creators/CreatorProfileForm.tsx:12</small>"]
    n9["CreatorProfileForm.toggle<br/><small>components/creators/CreatorProfileForm.tsx:19</small>"]
    n10["CreatorProfileForm.value<br/><small>components/creators/CreatorProfileForm.tsx:18</small>"]
  end
  subgraph g2["components/creators/PhotoPicker.tsx"]
    n2["PhotoPicker<br/><small>components/creators/PhotoPicker.tsx:13</small>"]
    n13["PhotoPicker.choose<br/><small>components/creators/PhotoPicker.tsx:21</small>"]
  end
  subgraph g3["components/creators/WorkManager.tsx"]
    n3["WorkManager<br/><small>components/creators/WorkManager.tsx:49</small>"]
    n14["WorkRow<br/><small>components/creators/WorkManager.tsx:14</small>"]
  end
  subgraph g4["components/layout/MartletNav.tsx"]
    n4["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g5["lib/creators.ts"]
    n5["getMyCreator<br/><small>lib/creators.ts:118</small>"]
    n6["isCreatorPreview<br/><small>lib/creators.ts:47</small>"]
    n24["getCreator<br/><small>lib/creators.ts:105</small>"]
    n25["session<br/><small>lib/creators.ts:49</small>"]
    n28["deleteMyCreatorProfile<br/><small>lib/creators.ts:185</small>"]
    n30["removeCreatorPhoto<br/><small>lib/creators.ts:215</small>"]
    n55["signed<br/><small>lib/creators.ts:58</small>"]
    n56["toCreator<br/><small>lib/creators.ts:65</small>"]
    n58["call<br/><small>lib/creators.ts:174</small>"]
    n59["photoPath<br/><small>lib/creators.ts:39</small>"]
    n62["deleteCreatorWork<br/><small>lib/creators.ts:222</small>"]
    n63["setCreatorCover<br/><small>lib/creators.ts:225</small>"]
    n78["filePath<br/><small>lib/creators.ts:45</small>"]
    n79["nameOf<br/><small>lib/creators.ts:44</small>"]
  end
  subgraph g6["lib/supabase/auth.ts"]
    n7["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n60["requireUser<br/><small>lib/supabase/auth.ts:43</small>"]
  end
  subgraph g7["app/creators/actions.ts"]
    n8["deleteProfileAction<br/><small>app/creators/actions.ts:51</small>"]
    n11["removePhotoAction<br/><small>app/creators/actions.ts:97</small>"]
    n29["friendly<br/><small>app/creators/actions.ts:19</small>"]
    n34["deleteWorkAction<br/><small>app/creators/actions.ts:103</small>"]
    n35["setCoverAction<br/><small>app/creators/actions.ts:110</small>"]
    n72["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g8["components/creators/CreatorAvatar.tsx"]
    n12["CreatorAvatar<br/><small>components/creators/CreatorAvatar.tsx:7</small>"]
  end
  subgraph g9["components/forms/FilePreview.tsx"]
    n15["FilePreview<br/><small>components/forms/FilePreview.tsx:10</small>"]
  end
  subgraph g10["components/game/drift/engine.ts"]
    n16["DriftEngine.reset<br/><small>components/game/drift/engine.ts:26</small>"]
    n37["DriftEngine.release<br/><small>components/game/drift/engine.ts:43</small>"]
  end
  subgraph g11["components/auth/AuthStatus.tsx"]
    n17["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g12["components/layout/AccountMenu.tsx"]
    n18["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n42["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g13["components/layout/MartletNavLinks.tsx"]
    n19["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n45["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n46["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g14["components/layout/ThemeSwitch.tsx"]
    n20["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g15["components/notifications/NotificationBell.tsx"]
    n21["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g16["lib/board.ts"]
    n22["isModerator<br/><small>lib/board.ts:163</small>"]
    n54["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g17["lib/supabase/env.ts"]
    n23["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n26["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g18["lib/supabase/server.ts"]
    n27["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g19["components/map/popup-bird.ts"]
    n31["birdColor<br/><small>components/map/popup-bird.ts:22</small>"]
    n32["birdSvg<br/><small>components/map/popup-bird.ts:68</small>"]
    n61["shade<br/><small>components/map/popup-bird.ts:29</small>"]
  end
  subgraph g20["lib/square-photo.ts"]
    n33["prepareSquarePhoto<br/><small>lib/square-photo.ts:6</small>"]
  end
  subgraph g21["lib/creator-catalog.ts"]
    n36["linkLabel<br/><small>lib/creator-catalog.ts:41</small>"]
  end
  subgraph g22["lib/drift.ts"]
    n38["newScore<br/><small>lib/drift.ts:76</small>"]
    n39["startingCar<br/><small>lib/drift.ts:146</small>"]
  end
  subgraph g23["components/auth/SignOutButton.tsx"]
    n40["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g24["components/achievements/useEarned.ts"]
    n41["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n64["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g25["components/layout/useMenu.ts"]
    n43["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g26["lib/useColorMode.ts"]
    n44["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n48["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n49["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n50["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n66["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n67["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n71["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
  end
  subgraph g27["components/layout/MoreNavItem.tsx"]
    n47["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n68["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
  end
  subgraph g28["components/meetups/PhotoPurge.tsx"]
    n51["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g29["lib/notifications.ts"]
    n52["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n53["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n76["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n77["notificationClient<br/><small>lib/notifications.ts:31</small>"]
  end
  subgraph g30["lib/mock-creators.ts"]
    n57["getMockCreators<br/><small>lib/mock-creators.ts:13</small>"]
  end
  subgraph g31["components/achievements/earn.ts"]
    n65["earn<br/><small>components/achievements/earn.ts:45</small>"]
  end
  subgraph g32["lib/custom-theme.ts"]
    n69["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n70["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
  end
  subgraph g33["app/marketplace/actions.ts"]
    n73["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g34["app/meetups/[id]/photo-actions.ts"]
    n74["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g35["components/trends/actions.ts"]
    n75["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n2 --> n11
  n2 --> n12
  n2 --> n13
  n3 --> n14
  n3 --> n15
  n3 -.->|?| n16
  n4 --> n17
  n4 --> n18
  n4 --> n19
  n4 --> n20
  n4 --> n21
  n4 --> n22
  n4 --> n7
  n4 --> n23
  n5 --> n24
  n5 --> n25
  n6 --> n23
  n7 --> n26
  n7 --> n27
  n8 --> n28
  n11 --> n29
  n11 --> n30
  n12 --> n31
  n12 --> n32
  n13 --> n33
  n14 --> n34
  n14 --> n35
  n14 --> n36
  n16 --> n37
  n16 --> n38
  n16 --> n39
  n17 --> n40
  n17 --> n23
  n18 --> n41
  n18 --> n42
  n18 --> n43
  n18 --> n44
  n19 --> n45
  n19 --> n46
  n19 --> n47
  n20 --> n48
  n20 --> n49
  n20 --> n44
  n20 --> n50
  n21 --> n51
  n21 --> n52
  n21 --> n53
  n21 --> n23
  n22 --> n54
  n23 --> n26
  n24 --> n25
  n24 --> n55
  n24 --> n56
  n24 --> n57
  n24 --> n23
  n25 --> n23
  n25 --> n27
  n27 --> n26
  n28 --> n58
  n30 --> n58
  n30 --> n59
  n30 --> n60
  n30 --> n27
  n32 --> n61
  n34 --> n29
  n34 --> n62
  n35 --> n29
  n35 --> n63
  n41 --> n64
  n44 --> n65
  n44 --> n66
  n44 --> n67
  n47 --> n68
  n47 --> n43
  n49 --> n69
  n49 --> n70
  n49 --> n66
  n49 --> n71
  n50 --> n65
  n50 --> n66
  n51 --> n72
  n51 --> n73
  n51 --> n74
  n51 --> n75
  n52 --> n76
  n52 --> n77
  n52 --> n23
  n53 --> n76
  n53 --> n77
  n53 --> n23
  n54 --> n23
  n54 --> n27
  n55 --> n59
  n56 --> n78
  n56 --> n79
  n56 --> n59
  n58 --> n60
  n58 --> n27
  n60 --> n7
  n62 --> n58
  n63 --> n58
  n77 --> n23
  n77 --> n27
  t0["+1 more"]:::faint
  n57 -.- t0
  t1["+1 more"]:::faint
  n58 -.- t1
  t2["+1 more"]:::faint
  n60 -.- t2
  t3["+1 more"]:::faint
  n61 -.- t3
  t4["+1 more"]:::faint
  n64 -.- t4
  t5["+5 more"]:::faint
  n65 -.- t5
  t6["+1 more"]:::faint
  n67 -.- t6
  t7["+1 more"]:::faint
  n68 -.- t7
  t8["+2 more"]:::faint
  n69 -.- t8
  t9["+1 more"]:::faint
  n72 -.- t9
  t10["+1 more"]:::faint
  n73 -.- t10
  t11["+1 more"]:::faint
  n74 -.- t11
  t12["+1 more"]:::faint
  n75 -.- t12
  t13["+1 more"]:::faint
  n76 -.- t13
  t14["+2 more"]:::faint
  n77 -.- t14
  t15["+1 more"]:::faint
  n79 -.- t15
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/creators/page.tsx::CreatorsPage`

80 functions, 112 calls, 11 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/creators/page.tsx"]
    n0["CreatorsPage<br/><small>app/creators/page.tsx:24</small>"]
    n1["chip<br/><small>app/creators/page.tsx:12</small>"]
    n2["href<br/><small>app/creators/page.tsx:17</small>"]
  end
  subgraph g1["components/creators/CreatorCard.tsx"]
    n3["CreatorCard<br/><small>components/creators/CreatorCard.tsx:18</small>"]
    n9["DisciplineChips<br/><small>components/creators/CreatorCard.tsx:6</small>"]
  end
  subgraph g2["components/layout/MartletNav.tsx"]
    n4["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g3["lib/creators.ts"]
    n5["getMyCreator<br/><small>lib/creators.ts:118</small>"]
    n6["isCreatorPreview<br/><small>lib/creators.ts:47</small>"]
    n7["listCreators<br/><small>lib/creators.ts:78</small>"]
    n18["getCreator<br/><small>lib/creators.ts:105</small>"]
    n19["session<br/><small>lib/creators.ts:49</small>"]
    n22["signed<br/><small>lib/creators.ts:58</small>"]
    n23["toCreator<br/><small>lib/creators.ts:65</small>"]
    n44["photoPath<br/><small>lib/creators.ts:39</small>"]
    n45["filePath<br/><small>lib/creators.ts:45</small>"]
    n46["nameOf<br/><small>lib/creators.ts:44</small>"]
    n63["first<br/><small>lib/creators.ts:43</small>"]
    n74["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g4["components/creators/CreatorAvatar.tsx"]
    n8["CreatorAvatar<br/><small>components/creators/CreatorAvatar.tsx:7</small>"]
  end
  subgraph g5["components/auth/AuthStatus.tsx"]
    n10["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g6["components/layout/AccountMenu.tsx"]
    n11["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n29["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g7["components/layout/MartletNavLinks.tsx"]
    n12["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n32["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n33["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g8["components/layout/ThemeSwitch.tsx"]
    n13["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g9["components/notifications/NotificationBell.tsx"]
    n14["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g10["lib/board.ts"]
    n15["isModerator<br/><small>lib/board.ts:163</small>"]
    n41["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g11["lib/supabase/auth.ts"]
    n16["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g12["lib/supabase/env.ts"]
    n17["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n42["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g13["lib/blocks.ts"]
    n20["blockedIds<br/><small>lib/blocks.ts:38</small>"]
    n21["inList<br/><small>lib/blocks.ts:45</small>"]
  end
  subgraph g14["lib/mock-creators.ts"]
    n24["getMockCreators<br/><small>lib/mock-creators.ts:13</small>"]
    n47["sample<br/><small>lib/mock-creators.ts:6</small>"]
  end
  subgraph g15["components/map/popup-bird.ts"]
    n25["birdColor<br/><small>components/map/popup-bird.ts:22</small>"]
    n26["birdSvg<br/><small>components/map/popup-bird.ts:68</small>"]
    n48["shade<br/><small>components/map/popup-bird.ts:29</small>"]
    n64["shade.ch<br/><small>components/map/popup-bird.ts:31</small>"]
  end
  subgraph g16["components/auth/SignOutButton.tsx"]
    n27["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g17["components/achievements/useEarned.ts"]
    n28["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n49["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g18["components/layout/useMenu.ts"]
    n30["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g19["lib/useColorMode.ts"]
    n31["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n35["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n36["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n37["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n51["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n52["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n56["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n70["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g20["components/layout/MoreNavItem.tsx"]
    n34["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n53["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n71["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g21["components/meetups/PhotoPurge.tsx"]
    n38["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g22["lib/notifications.ts"]
    n39["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n40["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n61["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n62["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n78["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g23["lib/supabase/server.ts"]
    n43["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g24["components/achievements/earn.ts"]
    n50["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n67["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n68["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n69["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g25["lib/custom-theme.ts"]
    n54["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n55["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n72["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n73["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
  end
  subgraph g26["app/creators/actions.ts"]
    n57["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g27["app/marketplace/actions.ts"]
    n58["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g28["app/meetups/[id]/photo-actions.ts"]
    n59["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g29["components/trends/actions.ts"]
    n60["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g30["lib/achievement-catalog.ts"]
    n65["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g31["app/achievements/actions.ts"]
    n66["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g32["lib/marketplace.ts"]
    n75["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
  end
  subgraph g33["lib/meetup-photos.ts"]
    n76["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
  end
  subgraph g34["lib/trends.ts"]
    n77["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g35["lib/meetups.ts"]
    n79["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n3 --> n8
  n3 --> n9
  n4 --> n10
  n4 --> n11
  n4 --> n12
  n4 --> n13
  n4 --> n14
  n4 --> n15
  n4 --> n16
  n4 --> n17
  n5 --> n18
  n5 --> n19
  n6 --> n17
  n7 --> n20
  n7 --> n21
  n7 --> n19
  n7 --> n22
  n7 --> n23
  n7 --> n24
  n7 --> n17
  n8 --> n25
  n8 --> n26
  n10 --> n27
  n10 --> n17
  n11 --> n28
  n11 --> n29
  n11 --> n30
  n11 --> n31
  n12 --> n32
  n12 --> n33
  n12 --> n34
  n13 --> n35
  n13 --> n36
  n13 --> n31
  n13 --> n37
  n14 --> n38
  n14 --> n39
  n14 --> n40
  n14 --> n17
  n15 --> n41
  n16 --> n42
  n16 --> n43
  n17 --> n42
  n18 --> n19
  n18 --> n22
  n18 --> n23
  n18 --> n24
  n18 --> n17
  n19 --> n17
  n19 --> n43
  n22 --> n44
  n23 --> n45
  n23 --> n46
  n23 --> n44
  n24 --> n47
  n26 --> n48
  n28 --> n49
  n31 --> n50
  n31 --> n51
  n31 --> n52
  n34 --> n53
  n34 --> n30
  n36 --> n54
  n36 --> n55
  n36 --> n51
  n36 --> n56
  n37 --> n50
  n37 --> n51
  n38 --> n57
  n38 --> n58
  n38 --> n59
  n38 --> n60
  n39 --> n61
  n39 --> n62
  n39 --> n17
  n40 --> n61
  n40 --> n62
  n40 --> n17
  n41 --> n17
  n41 --> n43
  n43 --> n42
  n46 --> n63
  n48 --> n64
  n49 --> n65
  n50 --> n66
  n50 --> n67
  n50 --> n68
  n50 --> n69
  n50 --> n65
  n52 --> n70
  n53 --> n71
  n54 --> n72
  n54 --> n73
  n57 --> n74
  n58 --> n75
  n59 --> n76
  n60 --> n77
  n61 --> n78
  n62 --> n79
  n62 --> n17
  n62 --> n43
  n66 --> n65
  n74 --> n19
  n77 --> n17
  n77 --> n43
  t0["+1 more"]:::faint
  n62 -.- t0
  t1["+1 more"]:::faint
  n66 -.- t1
  t2["+1 more"]:::faint
  n72 -.- t2
  t3["+6 more"]:::faint
  n73 -.- t3
  t4["+1 more"]:::faint
  n75 -.- t4
  t5["+1 more"]:::faint
  n76 -.- t5
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/creators/requests/[id]/page.tsx::RequestPage`

80 functions, 110 calls, 14 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/creators/requests/[id]/page.tsx"]
    n0["RequestPage<br/><small>app/creators/requests/[id]/page.tsx:16</small>"]
  end
  subgraph g1["components/creators/RequestControls.tsx"]
    n1["RequestStatusControls<br/><small>components/creators/RequestControls.tsx:81</small>"]
    n2["RequestThread<br/><small>components/creators/RequestControls.tsx:44</small>"]
    n6["RequestStatusControls.set<br/><small>components/creators/RequestControls.tsx:84</small>"]
  end
  subgraph g2["components/layout/MartletNav.tsx"]
    n3["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g3["lib/creator-catalog.ts"]
    n4["formatBudget<br/><small>lib/creator-catalog.ts:50</small>"]
  end
  subgraph g4["lib/creators.ts"]
    n5["getCreatorRequest<br/><small>lib/creators.ts:145</small>"]
    n17["session<br/><small>lib/creators.ts:49</small>"]
    n18["toRequests<br/><small>lib/creators.ts:123</small>"]
    n42["nameOf<br/><small>lib/creators.ts:44</small>"]
    n44["setCreatorRequestStatus<br/><small>lib/creators.ts:231</small>"]
    n62["first<br/><small>lib/creators.ts:43</small>"]
    n63["call<br/><small>lib/creators.ts:174</small>"]
    n75["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g5["components/board/BoardControls.tsx"]
    n7["ReportButton<br/><small>components/board/BoardControls.tsx:38</small>"]
  end
  subgraph g6["components/game/drift/engine.ts"]
    n8["DriftEngine.reset<br/><small>components/game/drift/engine.ts:26</small>"]
    n22["DriftEngine.release<br/><small>components/game/drift/engine.ts:43</small>"]
  end
  subgraph g7["components/auth/AuthStatus.tsx"]
    n9["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g8["components/layout/AccountMenu.tsx"]
    n10["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n27["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g9["components/layout/MartletNavLinks.tsx"]
    n11["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n30["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n31["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g10["components/layout/ThemeSwitch.tsx"]
    n12["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g11["components/notifications/NotificationBell.tsx"]
    n13["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g12["lib/board.ts"]
    n14["isModerator<br/><small>lib/board.ts:163</small>"]
    n39["session<br/><small>lib/board.ts:37</small>"]
    n47["reportContent<br/><small>lib/board.ts:155</small>"]
    n65["rpcError<br/><small>lib/board.ts:105</small>"]
  end
  subgraph g13["lib/supabase/auth.ts"]
    n15["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n64["requireUser<br/><small>lib/supabase/auth.ts:43</small>"]
  end
  subgraph g14["lib/supabase/env.ts"]
    n16["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n40["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g15["app/creators/actions.ts"]
    n19["requestStatusAction<br/><small>app/creators/actions.ts:149</small>"]
    n43["friendly<br/><small>app/creators/actions.ts:19</small>"]
    n56["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g16["app/board/actions.ts"]
    n20["blockAction<br/><small>app/board/actions.ts:98</small>"]
    n21["reportAction<br/><small>app/board/actions.ts:86</small>"]
    n45["friendly<br/><small>app/board/actions.ts:17</small>"]
  end
  subgraph g17["lib/drift.ts"]
    n23["newScore<br/><small>lib/drift.ts:76</small>"]
    n24["startingCar<br/><small>lib/drift.ts:146</small>"]
  end
  subgraph g18["components/auth/SignOutButton.tsx"]
    n25["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g19["components/achievements/useEarned.ts"]
    n26["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n48["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g20["components/layout/useMenu.ts"]
    n28["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g21["lib/useColorMode.ts"]
    n29["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n33["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n34["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n35["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n50["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n51["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n55["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n71["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g22["components/layout/MoreNavItem.tsx"]
    n32["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n52["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n72["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g23["components/meetups/PhotoPurge.tsx"]
    n36["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g24["lib/notifications.ts"]
    n37["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n38["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n60["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n61["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n79["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g25["lib/supabase/server.ts"]
    n41["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g26["lib/blocks.ts"]
    n46["blockAuthor<br/><small>lib/blocks.ts:13</small>"]
  end
  subgraph g27["components/achievements/earn.ts"]
    n49["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n68["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n69["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n70["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g28["lib/custom-theme.ts"]
    n53["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n54["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n73["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n74["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
  end
  subgraph g29["app/marketplace/actions.ts"]
    n57["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g30["app/meetups/[id]/photo-actions.ts"]
    n58["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g31["components/trends/actions.ts"]
    n59["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g32["lib/achievement-catalog.ts"]
    n66["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g33["app/achievements/actions.ts"]
    n67["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g34["lib/marketplace.ts"]
    n76["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
  end
  subgraph g35["lib/meetup-photos.ts"]
    n77["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
  end
  subgraph g36["lib/trends.ts"]
    n78["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n1 --> n6
  n2 --> n7
  n2 -.->|?| n8
  n3 --> n9
  n3 --> n10
  n3 --> n11
  n3 --> n12
  n3 --> n13
  n3 --> n14
  n3 --> n15
  n3 --> n16
  n5 --> n17
  n5 --> n18
  n6 --> n19
  n7 --> n20
  n7 --> n21
  n8 --> n22
  n8 --> n23
  n8 --> n24
  n9 --> n25
  n9 --> n16
  n10 --> n26
  n10 --> n27
  n10 --> n28
  n10 --> n29
  n11 --> n30
  n11 --> n31
  n11 --> n32
  n12 --> n33
  n12 --> n34
  n12 --> n29
  n12 --> n35
  n13 --> n36
  n13 --> n37
  n13 --> n38
  n13 --> n16
  n14 --> n39
  n15 --> n40
  n15 --> n41
  n16 --> n40
  n17 --> n16
  n17 --> n41
  n18 --> n42
  n19 --> n43
  n19 --> n44
  n20 --> n45
  n20 --> n46
  n21 --> n45
  n21 --> n47
  n26 --> n48
  n29 --> n49
  n29 --> n50
  n29 --> n51
  n32 --> n52
  n32 --> n28
  n34 --> n53
  n34 --> n54
  n34 --> n50
  n34 --> n55
  n35 --> n49
  n35 --> n50
  n36 --> n56
  n36 --> n57
  n36 --> n58
  n36 --> n59
  n37 --> n60
  n37 --> n61
  n37 --> n16
  n38 --> n60
  n38 --> n61
  n38 --> n16
  n39 --> n16
  n39 --> n41
  n41 --> n40
  n42 --> n62
  n44 --> n63
  n46 --> n64
  n46 --> n41
  n47 --> n65
  n47 --> n64
  n47 --> n41
  n48 --> n66
  n49 --> n67
  n49 --> n68
  n49 --> n69
  n49 --> n70
  n49 --> n66
  n51 --> n71
  n52 --> n72
  n53 --> n73
  n53 --> n74
  n56 --> n75
  n57 --> n76
  n58 --> n77
  n59 --> n78
  n60 --> n79
  n61 --> n16
  n61 --> n41
  n63 --> n64
  n63 --> n41
  n64 --> n15
  n67 --> n66
  n75 --> n17
  n78 --> n16
  n78 --> n41
  t0["+2 more"]:::faint
  n61 -.- t0
  t1["+1 more"]:::faint
  n63 -.- t1
  t2["+1 more"]:::faint
  n64 -.- t2
  t3["+1 more"]:::faint
  n67 -.- t3
  t4["+1 more"]:::faint
  n73 -.- t4
  t5["+6 more"]:::faint
  n74 -.- t5
  t6["+1 more"]:::faint
  n76 -.- t6
  t7["+1 more"]:::faint
  n77 -.- t7
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/creators/requests/page.tsx::RequestsPage`

75 functions, 112 calls, 8 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/creators/requests/page.tsx"]
    n0["RequestsPage<br/><small>app/creators/requests/page.tsx:40</small>"]
    n1["RequestList<br/><small>app/creators/requests/page.tsx:13</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n2["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["lib/creators.ts"]
    n3["isCreatorPreview<br/><small>lib/creators.ts:47</small>"]
    n4["listMyRequests<br/><small>lib/creators.ts:133</small>"]
    n14["session<br/><small>lib/creators.ts:49</small>"]
    n15["toRequests<br/><small>lib/creators.ts:123</small>"]
    n33["nameOf<br/><small>lib/creators.ts:44</small>"]
    n48["first<br/><small>lib/creators.ts:43</small>"]
    n58["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g3["lib/creator-catalog.ts"]
    n5["formatBudget<br/><small>lib/creator-catalog.ts:50</small>"]
  end
  subgraph g4["components/auth/AuthStatus.tsx"]
    n6["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g5["components/layout/AccountMenu.tsx"]
    n7["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n18["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g6["components/layout/MartletNavLinks.tsx"]
    n8["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n21["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n22["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g7["components/layout/ThemeSwitch.tsx"]
    n9["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g8["components/notifications/NotificationBell.tsx"]
    n10["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g9["lib/board.ts"]
    n11["isModerator<br/><small>lib/board.ts:163</small>"]
    n30["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g10["lib/supabase/auth.ts"]
    n12["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n64["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g11["lib/supabase/env.ts"]
    n13["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n31["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g12["components/auth/SignOutButton.tsx"]
    n16["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g13["components/achievements/useEarned.ts"]
    n17["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n34["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g14["components/layout/useMenu.ts"]
    n19["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g15["lib/useColorMode.ts"]
    n20["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n24["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n25["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n26["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n36["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n37["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n41["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n54["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g16["components/layout/MoreNavItem.tsx"]
    n23["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n38["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n55["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g17["components/meetups/PhotoPurge.tsx"]
    n27["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g18["lib/notifications.ts"]
    n28["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n29["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n46["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n47["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n62["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g19["lib/supabase/server.ts"]
    n32["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g20["components/achievements/earn.ts"]
    n35["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n51["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n52["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n53["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g21["lib/custom-theme.ts"]
    n39["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n40["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n56["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n57["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n67["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n68["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n69["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n70["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n71["mix<br/><small>lib/custom-theme.ts:40</small>"]
    n72["shiftLightness<br/><small>lib/custom-theme.ts:68</small>"]
  end
  subgraph g22["app/creators/actions.ts"]
    n42["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g23["app/marketplace/actions.ts"]
    n43["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g24["app/meetups/[id]/photo-actions.ts"]
    n44["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g25["components/trends/actions.ts"]
    n45["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g26["lib/achievement-catalog.ts"]
    n49["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g27["app/achievements/actions.ts"]
    n50["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g28["lib/marketplace.ts"]
    n59["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
    n73["session<br/><small>lib/marketplace.ts:40</small>"]
  end
  subgraph g29["lib/meetup-photos.ts"]
    n60["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
    n74["session<br/><small>lib/meetup-photos.ts:28</small>"]
  end
  subgraph g30["lib/trends.ts"]
    n61["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g31["lib/meetups.ts"]
    n63["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g32["lib/achievements.ts"]
    n65["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g33["lib/contrast.ts"]
    n66["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n1 --> n5
  n2 --> n6
  n2 --> n7
  n2 --> n8
  n2 --> n9
  n2 --> n10
  n2 --> n11
  n2 --> n12
  n2 --> n13
  n3 --> n13
  n4 --> n14
  n4 --> n15
  n6 --> n16
  n6 --> n13
  n7 --> n17
  n7 --> n18
  n7 --> n19
  n7 --> n20
  n8 --> n21
  n8 --> n22
  n8 --> n23
  n9 --> n24
  n9 --> n25
  n9 --> n20
  n9 --> n26
  n10 --> n27
  n10 --> n28
  n10 --> n29
  n10 --> n13
  n11 --> n30
  n12 --> n31
  n12 --> n32
  n13 --> n31
  n14 --> n13
  n14 --> n32
  n15 --> n33
  n17 --> n34
  n20 --> n35
  n20 --> n36
  n20 --> n37
  n23 --> n38
  n23 --> n19
  n25 --> n39
  n25 --> n40
  n25 --> n36
  n25 --> n41
  n26 --> n35
  n26 --> n36
  n27 --> n42
  n27 --> n43
  n27 --> n44
  n27 --> n45
  n28 --> n46
  n28 --> n47
  n28 --> n13
  n29 --> n46
  n29 --> n47
  n29 --> n13
  n30 --> n13
  n30 --> n32
  n32 --> n31
  n33 --> n48
  n34 --> n49
  n35 --> n50
  n35 --> n51
  n35 --> n52
  n35 --> n53
  n35 --> n49
  n37 --> n54
  n38 --> n55
  n39 --> n56
  n39 --> n57
  n42 --> n58
  n43 --> n59
  n44 --> n60
  n45 --> n61
  n46 --> n62
  n47 --> n63
  n47 --> n64
  n47 --> n13
  n47 --> n32
  n50 --> n49
  n50 --> n65
  n56 --> n66
  n57 --> n67
  n57 --> n68
  n57 --> n69
  n57 --> n70
  n57 --> n71
  n57 --> n72
  n58 --> n14
  n59 --> n73
  n60 --> n74
  n61 --> n13
  n61 --> n32
  n65 --> n13
  n65 --> n32
  n67 --> n66
  n67 --> n70
  n67 --> n72
  n68 --> n71
  n69 --> n70
  n69 --> n71
  n70 --> n72
  n73 --> n13
  n73 --> n32
  n74 --> n13
  n74 --> n32
  t0["+2 more"]:::faint
  n65 -.- t0
  t1["+1 more"]:::faint
  n66 -.- t1
  t2["+1 more"]:::faint
  n70 -.- t2
  t3["+2 more"]:::faint
  n71 -.- t3
  t4["+2 more"]:::faint
  n72 -.- t4
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/explore/page.tsx::ExplorePage`

80 functions, 111 calls, 50 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/explore/page.tsx"]
    n0["ExplorePage<br/><small>app/explore/page.tsx:11</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n1["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["components/map/CampusMap.tsx"]
    n2["CampusMap<br/><small>components/map/CampusMap.tsx:51</small>"]
    n15["CampusMap.chipState<br/><small>components/map/CampusMap.tsx:232</small>"]
    n16["CampusMap.load<br/><small>components/map/CampusMap.tsx:187</small>"]
    n17["popupContent<br/><small>components/map/CampusMap.tsx:29</small>"]
  end
  subgraph g3["lib/landmarks.ts"]
    n3["listLandmarks<br/><small>lib/landmarks.ts:96</small>"]
    n35["currentUserId<br/><small>lib/landmarks.ts:58</small>"]
    n36["unlockCounts<br/><small>lib/landmarks.ts:63</small>"]
  end
  subgraph g4["lib/meetups.ts"]
    n4["listMeetups<br/><small>lib/meetups.ts:123</small>"]
    n39["currentUserId<br/><small>lib/meetups.ts:72</small>"]
    n40["guestMeetups<br/><small>lib/meetups.ts:115</small>"]
    n41["toSummary<br/><small>lib/meetups.ts:98</small>"]
    n42["userReactions<br/><small>lib/meetups.ts:78</small>"]
  end
  subgraph g5["lib/places.ts"]
    n5["listPlaces<br/><small>lib/places.ts:42</small>"]
    n45["client<br/><small>lib/places.ts:35</small>"]
  end
  subgraph g6["components/auth/AuthStatus.tsx"]
    n6["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g7["components/layout/AccountMenu.tsx"]
    n7["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n48["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g8["components/layout/MartletNavLinks.tsx"]
    n8["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n51["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n52["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g9["components/layout/ThemeSwitch.tsx"]
    n9["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g10["components/notifications/NotificationBell.tsx"]
    n10["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g11["lib/board.ts"]
    n11["isModerator<br/><small>lib/board.ts:163</small>"]
    n60["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g12["lib/supabase/auth.ts"]
    n12["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g13["lib/supabase/env.ts"]
    n13["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n61["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g14["components/map/BusRouteFilter.tsx"]
    n14["BusRouteFilter<br/><small>components/map/BusRouteFilter.tsx:8</small>"]
    n62["BusRouteFilter.add<br/><small>components/map/BusRouteFilter.tsx:19</small>"]
  end
  subgraph g15["components/map/GoogleOverviewMap.tsx"]
    n18["GoogleOverviewMap<br/><small>components/map/GoogleOverviewMap.tsx:15</small>"]
    n68["GoogleOverviewMap.open<br/><small>components/map/GoogleOverviewMap.tsx:55</small>"]
  end
  subgraph g16["components/map/bus-layers.ts"]
    n19["onRoutePicked<br/><small>components/map/bus-layers.ts:289</small>"]
    n20["setAllRoutesVisible<br/><small>components/map/bus-layers.ts:272</small>"]
    n21["setPickedRoutes<br/><small>components/map/bus-layers.ts:253</small>"]
    n63["loadRouteIndex<br/><small>components/map/bus-layers.ts:295</small>"]
    n64["routeColour<br/><small>components/map/bus-layers.ts:36</small>"]
    n65["nearbyRoutes<br/><small>components/map/bus-layers.ts:264</small>"]
    n66["setBusesVisible<br/><small>components/map/bus-layers.ts:241</small>"]
    n70["stateOf<br/><small>components/map/bus-layers.ts:41</small>"]
    n71["apply<br/><small>components/map/bus-layers.ts:161</small>"]
  end
  subgraph g17["components/map/landmark-markers.ts"]
    n22["landmarkMarker<br/><small>components/map/landmark-markers.ts:12</small>"]
    n23["landmarkPopupContent<br/><small>components/map/landmark-markers.ts:28</small>"]
  end
  subgraph g18["components/map/map-achievements.ts"]
    n24["openedLandmark<br/><small>components/map/map-achievements.ts:18</small>"]
    n25["watchMapAngle<br/><small>components/map/map-achievements.ts:28</small>"]
    n78["metresFromCampus<br/><small>components/map/map-achievements.ts:10</small>"]
  end
  subgraph g19["components/map/map-config.ts"]
    n26["createCampusMap<br/><small>components/map/map-config.ts:23</small>"]
  end
  subgraph g20["components/map/map-mode.ts"]
    n27["useMapColorMode<br/><small>components/map/map-mode.ts:23</small>"]
    n79["initialMapStyle<br/><small>components/map/map-mode.ts:14</small>"]
  end
  subgraph g21["components/map/pixel-markers.ts"]
    n28["meetupMarker<br/><small>components/map/pixel-markers.ts:32</small>"]
    n29["placeMarker<br/><small>components/map/pixel-markers.ts:24</small>"]
    n30["placePopupContent<br/><small>components/map/pixel-markers.ts:37</small>"]
  end
  subgraph g22["components/map/transit-layers.ts"]
    n31["setBixiVisible<br/><small>components/map/transit-layers.ts:97</small>"]
    n32["setMetroVisible<br/><small>components/map/transit-layers.ts:89</small>"]
  end
  subgraph g23["lib/meetup-categories.ts"]
    n33["filterMeetupsByCategory<br/><small>lib/meetup-categories.ts:13</small>"]
  end
  subgraph g24["lib/meetup-location.ts"]
    n34["hasMeetupCoordinates<br/><small>lib/meetup-location.ts:11</small>"]
  end
  subgraph g25["lib/mock-landmarks.ts"]
    n37["getMockLandmarks<br/><small>lib/mock-landmarks.ts:7</small>"]
  end
  subgraph g26["lib/supabase/server.ts"]
    n38["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g27["lib/mock-meetups.ts"]
    n43["getMockMeetups<br/><small>lib/mock-meetups.ts:38</small>"]
  end
  subgraph g28["lib/place-kinds.ts"]
    n44["isPlaceKind<br/><small>lib/place-kinds.ts:14</small>"]
  end
  subgraph g29["components/auth/SignOutButton.tsx"]
    n46["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g30["components/achievements/useEarned.ts"]
    n47["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
  end
  subgraph g31["components/layout/useMenu.ts"]
    n49["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g32["lib/useColorMode.ts"]
    n50["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n54["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n55["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n56["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
  end
  subgraph g33["components/layout/MoreNavItem.tsx"]
    n53["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
  end
  subgraph g34["components/meetups/PhotoPurge.tsx"]
    n57["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g35["lib/notifications.ts"]
    n58["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n59["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
  end
  subgraph g36["components/map/popup-content.ts"]
    n67["buildPopup<br/><small>components/map/popup-content.ts:24</small>"]
  end
  subgraph g37["lib/google-maps.ts"]
    n69["loadGoogleLibrary<br/><small>lib/google-maps.ts:11</small>"]
  end
  subgraph g38["components/map/landmark-tower.ts"]
    n72["towerCells<br/><small>components/map/landmark-tower.ts:128</small>"]
    n73["towerSvg<br/><small>components/map/landmark-tower.ts:137</small>"]
    n74["towerTier<br/><small>components/map/landmark-tower.ts:17</small>"]
  end
  subgraph g39["components/achievements/earn.ts"]
    n75["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n76["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n77["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n1 --> n11
  n1 --> n12
  n1 --> n13
  n2 --> n14
  n2 --> n15
  n2 --> n16
  n2 --> n17
  n2 --> n18
  n2 --> n19
  n2 --> n20
  n2 --> n21
  n2 --> n22
  n2 --> n23
  n2 --> n24
  n2 --> n25
  n2 --> n26
  n2 --> n27
  n2 --> n28
  n2 --> n29
  n2 --> n30
  n2 --> n31
  n2 --> n32
  n2 --> n33
  n2 --> n34
  n3 --> n35
  n3 --> n36
  n3 --> n37
  n3 --> n13
  n3 --> n38
  n4 --> n39
  n4 --> n40
  n4 --> n41
  n4 --> n42
  n4 --> n43
  n4 --> n13
  n4 --> n38
  n5 --> n44
  n5 --> n45
  n5 --> n13
  n6 --> n46
  n6 --> n13
  n7 --> n47
  n7 --> n48
  n7 --> n49
  n7 --> n50
  n8 --> n51
  n8 --> n52
  n8 --> n53
  n9 --> n54
  n9 --> n55
  n9 --> n50
  n9 --> n56
  n10 --> n57
  n10 --> n58
  n10 --> n59
  n10 --> n13
  n11 --> n60
  n12 --> n61
  n12 --> n38
  n13 --> n61
  n14 --> n62
  n14 --> n63
  n14 --> n64
  n16 --> n65
  n16 --> n66
  n17 --> n67
  n18 --> n68
  n18 --> n69
  n19 --> n70
  n20 --> n71
  n20 --> n70
  n21 --> n71
  n21 --> n70
  n22 --> n72
  n22 --> n73
  n22 --> n74
  n23 --> n67
  n24 --> n75
  n24 --> n76
  n24 --> n77
  n24 --> n78
  n26 --> n79
  n27 --> n54
  n30 --> n67
  n38 --> n61
  n40 --> n41
  n45 --> n38
  n50 --> n75
  n53 --> n49
  n56 --> n75
  n58 --> n13
  n59 --> n13
  n60 --> n13
  n60 --> n38
  n66 --> n71
  n66 --> n70
  n70 --> n71
  n71 --> n71
  n71 --> n64
  n75 --> n76
  n75 --> n77
  t0["+2 more"]:::faint
  n26 -.- t0
  t1["+1 more"]:::faint
  n27 -.- t1
  t2["+2 more"]:::faint
  n28 -.- t2
  t3["+2 more"]:::faint
  n29 -.- t3
  t4["+2 more"]:::faint
  n31 -.- t4
  t5["+3 more"]:::faint
  n32 -.- t5
  t6["+2 more"]:::faint
  n41 -.- t6
  t7["+1 more"]:::faint
  n43 -.- t7
  t8["+1 more"]:::faint
  n47 -.- t8
  t9["+2 more"]:::faint
  n50 -.- t9
  t10["+1 more"]:::faint
  n53 -.- t10
  t11["+4 more"]:::faint
  n55 -.- t11
  t12["+1 more"]:::faint
  n56 -.- t12
  t13["+4 more"]:::faint
  n57 -.- t13
  t14["+2 more"]:::faint
  n58 -.- t14
  t15["+2 more"]:::faint
  n59 -.- t15
  t16["+1 more"]:::faint
  n65 -.- t16
  t17["+3 more"]:::faint
  n67 -.- t17
  t18["+3 more"]:::faint
  n70 -.- t18
  t19["+4 more"]:::faint
  n71 -.- t19
  t20["+1 more"]:::faint
  n72 -.- t20
  t21["+1 more"]:::faint
  n73 -.- t21
  t22["+3 more"]:::faint
  n75 -.- t22
  t23["+2 more"]:::faint
  n79 -.- t23
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/groups/[id]/page.tsx::GroupPage`

80 functions, 122 calls, 22 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/groups/[id]/page.tsx"]
    n0["GroupPage<br/><small>app/groups/[id]/page.tsx:28</small>"]
    n1["load<br/><small>app/groups/[id]/page.tsx:21</small>"]
  end
  subgraph g1["components/feed/MeetupCard.tsx"]
    n2["MeetupCard<br/><small>components/feed/MeetupCard.tsx:23</small>"]
  end
  subgraph g2["components/groups/GroupChat.tsx"]
    n3["GroupChat<br/><small>components/groups/GroupChat.tsx:19</small>"]
    n22["stamp<br/><small>components/groups/GroupChat.tsx:12</small>"]
  end
  subgraph g3["components/groups/GroupControls.tsx"]
    n4["GroupControls<br/><small>components/groups/GroupControls.tsx:12</small>"]
    n5["InviteCode<br/><small>components/groups/GroupControls.tsx:48</small>"]
    n24["GroupControls.run<br/><small>components/groups/GroupControls.tsx:15</small>"]
  end
  subgraph g4["components/groups/GroupForm.tsx"]
    n6["GroupForm<br/><small>components/groups/GroupForm.tsx:18</small>"]
  end
  subgraph g5["components/groups/MemberList.tsx"]
    n7["MemberList<br/><small>components/groups/MemberList.tsx:11</small>"]
    n26["MemberList.run<br/><small>components/groups/MemberList.tsx:14</small>"]
  end
  subgraph g6["components/layout/MartletNav.tsx"]
    n8["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g7["lib/group-chat.ts"]
    n9["getGroupChat<br/><small>lib/group-chat.ts:12</small>"]
  end
  subgraph g8["lib/meetups.ts"]
    n10["listGroupMeetups<br/><small>lib/meetups.ts:288</small>"]
    n34["currentUserId<br/><small>lib/meetups.ts:72</small>"]
    n35["toSummary<br/><small>lib/meetups.ts:98</small>"]
    n36["userReactions<br/><small>lib/meetups.ts:78</small>"]
    n66["firstCount<br/><small>lib/meetups.ts:63</small>"]
    n67["hostName<br/><small>lib/meetups.ts:67</small>"]
  end
  subgraph g9["lib/supabase/auth.ts"]
    n11["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g10["lib/supabase/env.ts"]
    n12["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n37["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g11["lib/groups.ts"]
    n13["getGroup<br/><small>lib/groups.ts:98</small>"]
    n38["client<br/><small>lib/groups.ts:40</small>"]
    n39["myRoles<br/><small>lib/groups.ts:54</small>"]
    n40["toGroup<br/><small>lib/groups.ts:27</small>"]
    n46["deleteGroup<br/><small>lib/groups.ts:174</small>"]
    n47["joinGroup<br/><small>lib/groups.ts:152</small>"]
    n48["leaveGroup<br/><small>lib/groups.ts:167</small>"]
    n49["resetGroupCode<br/><small>lib/groups.ts:180</small>"]
    n71["fail<br/><small>lib/groups.ts:128</small>"]
    n72["signedInClient<br/><small>lib/groups.ts:46</small>"]
    n73["removeGroupMember<br/><small>lib/groups.ts:187</small>"]
    n74["setGroupAdmin<br/><small>lib/groups.ts:193</small>"]
  end
  subgraph g12["components/feed/MeetupCategoryBadge.tsx"]
    n14["MeetupCategoryBadge<br/><small>components/feed/MeetupCategoryBadge.tsx:4</small>"]
  end
  subgraph g13["components/social/FlapButton.tsx"]
    n15["FlapButton<br/><small>components/social/FlapButton.tsx:8</small>"]
  end
  subgraph g14["components/social/PeckButton.tsx"]
    n16["PeckButton<br/><small>components/social/PeckButton.tsx:12</small>"]
  end
  subgraph g15["lib/meetup-window.ts"]
    n17["endsAtMs<br/><small>lib/meetup-window.ts:12</small>"]
    n18["formatDuration<br/><small>lib/meetup-window.ts:25</small>"]
    n19["meetupPhase<br/><small>lib/meetup-window.ts:19</small>"]
  end
  subgraph g16["app/groups/[id]/chat-actions.ts"]
    n20["groupChatAction<br/><small>app/groups/[id]/chat-actions.ts:7</small>"]
  end
  subgraph g17["components/board/BoardControls.tsx"]
    n21["ReportButton<br/><small>components/board/BoardControls.tsx:38</small>"]
  end
  subgraph g18["lib/supabase/client.ts"]
    n23["createClient<br/><small>lib/supabase/client.ts:4</small>"]
  end
  subgraph g19["app/groups/actions.ts"]
    n25["groupAction<br/><small>app/groups/actions.ts:61</small>"]
    n44["friendly<br/><small>app/groups/actions.ts:13</small>"]
    n45["refresh<br/><small>app/groups/actions.ts:18</small>"]
    n50["memberAction<br/><small>app/groups/actions.ts:80</small>"]
  end
  subgraph g20["components/auth/AuthStatus.tsx"]
    n27["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g21["components/layout/AccountMenu.tsx"]
    n28["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n53["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g22["components/layout/MartletNavLinks.tsx"]
    n29["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n56["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n57["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g23["components/layout/ThemeSwitch.tsx"]
    n30["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g24["components/notifications/NotificationBell.tsx"]
    n31["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g25["lib/board.ts"]
    n32["isModerator<br/><small>lib/board.ts:163</small>"]
    n65["session<br/><small>lib/board.ts:37</small>"]
    n70["reportContent<br/><small>lib/board.ts:155</small>"]
  end
  subgraph g26["lib/supabase/server.ts"]
    n33["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g27["components/social/ReactionButton.tsx"]
    n41["ReactionButton<br/><small>components/social/ReactionButton.tsx:24</small>"]
  end
  subgraph g28["app/board/actions.ts"]
    n42["blockAction<br/><small>app/board/actions.ts:98</small>"]
    n43["reportAction<br/><small>app/board/actions.ts:86</small>"]
    n68["friendly<br/><small>app/board/actions.ts:17</small>"]
  end
  subgraph g29["components/auth/SignOutButton.tsx"]
    n51["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g30["components/achievements/useEarned.ts"]
    n52["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n75["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g31["components/layout/useMenu.ts"]
    n54["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g32["lib/useColorMode.ts"]
    n55["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n59["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n60["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n61["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n77["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n78["resolve<br/><small>lib/useColorMode.ts:52</small>"]
  end
  subgraph g33["components/layout/MoreNavItem.tsx"]
    n58["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n79["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
  end
  subgraph g34["components/meetups/PhotoPurge.tsx"]
    n62["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g35["lib/notifications.ts"]
    n63["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n64["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
  end
  subgraph g36["lib/blocks.ts"]
    n69["blockAuthor<br/><small>lib/blocks.ts:13</small>"]
  end
  subgraph g37["components/achievements/earn.ts"]
    n76["earn<br/><small>components/achievements/earn.ts:45</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n0 --> n9
  n0 --> n10
  n0 --> n11
  n0 --> n12
  n1 --> n13
  n2 --> n14
  n2 --> n15
  n2 --> n16
  n2 --> n17
  n2 --> n18
  n2 --> n19
  n3 --> n20
  n3 --> n21
  n3 --> n22
  n3 --> n23
  n4 --> n24
  n5 --> n25
  n7 --> n26
  n8 --> n27
  n8 --> n28
  n8 --> n29
  n8 --> n30
  n8 --> n31
  n8 --> n32
  n8 --> n11
  n8 --> n12
  n9 --> n12
  n9 --> n33
  n10 --> n34
  n10 --> n35
  n10 --> n36
  n10 --> n12
  n10 --> n33
  n11 --> n37
  n11 --> n33
  n12 --> n37
  n13 --> n38
  n13 --> n39
  n13 --> n40
  n13 --> n12
  n15 --> n41
  n16 --> n41
  n19 --> n17
  n20 --> n9
  n21 --> n42
  n21 --> n43
  n23 --> n37
  n24 --> n25
  n25 --> n44
  n25 --> n45
  n25 --> n46
  n25 --> n47
  n25 --> n48
  n25 --> n49
  n26 --> n50
  n27 --> n51
  n27 --> n12
  n28 --> n52
  n28 --> n53
  n28 --> n54
  n28 --> n55
  n29 --> n56
  n29 --> n57
  n29 --> n58
  n30 --> n59
  n30 --> n60
  n30 --> n55
  n30 --> n61
  n31 --> n62
  n31 --> n63
  n31 --> n64
  n31 --> n12
  n32 --> n65
  n33 --> n37
  n35 --> n66
  n35 --> n67
  n38 --> n33
  n42 --> n68
  n42 --> n69
  n43 --> n68
  n43 --> n70
  n46 --> n71
  n46 --> n72
  n47 --> n71
  n47 --> n72
  n48 --> n71
  n48 --> n72
  n49 --> n71
  n49 --> n72
  n50 --> n44
  n50 --> n45
  n50 --> n73
  n50 --> n74
  n52 --> n75
  n55 --> n76
  n55 --> n77
  n55 --> n78
  n58 --> n79
  n58 --> n54
  n60 --> n77
  n61 --> n76
  n61 --> n77
  n63 --> n12
  n64 --> n12
  n65 --> n12
  n65 --> n33
  n69 --> n33
  n70 --> n33
  n72 --> n38
  n72 --> n12
  n73 --> n71
  n73 --> n72
  n74 --> n71
  n74 --> n72
  t0["+3 more"]:::faint
  n60 -.- t0
  t1["+4 more"]:::faint
  n62 -.- t1
  t2["+2 more"]:::faint
  n63 -.- t2
  t3["+2 more"]:::faint
  n64 -.- t3
  t4["+1 more"]:::faint
  n69 -.- t4
  t5["+2 more"]:::faint
  n70 -.- t5
  t6["+1 more"]:::faint
  n75 -.- t6
  t7["+5 more"]:::faint
  n76 -.- t7
  t8["+1 more"]:::faint
  n78 -.- t8
  t9["+1 more"]:::faint
  n79 -.- t9
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/groups/page.tsx::GroupsPage`

78 functions, 118 calls, 8 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/groups/page.tsx"]
    n0["GroupsPage<br/><small>app/groups/page.tsx:17</small>"]
    n1["GroupsPage.signIn<br/><small>app/groups/page.tsx:20</small>"]
  end
  subgraph g1["components/groups/GroupCard.tsx"]
    n2["GroupCard<br/><small>components/groups/GroupCard.tsx:8</small>"]
  end
  subgraph g2["components/groups/GroupForm.tsx"]
    n3["GroupForm<br/><small>components/groups/GroupForm.tsx:18</small>"]
  end
  subgraph g3["components/groups/GroupsExplorer.tsx"]
    n4["GroupsExplorer<br/><small>components/groups/GroupsExplorer.tsx:10</small>"]
    n10["GroupsExplorer.pill<br/><small>components/groups/GroupsExplorer.tsx:16</small>"]
  end
  subgraph g4["components/groups/JoinByCodeForm.tsx"]
    n5["JoinByCodeForm<br/><small>components/groups/JoinByCodeForm.tsx:7</small>"]
  end
  subgraph g5["components/layout/MartletNav.tsx"]
    n6["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g6["lib/groups.ts"]
    n7["listGroups<br/><small>lib/groups.ts:61</small>"]
    n17["client<br/><small>lib/groups.ts:40</small>"]
    n18["myRoles<br/><small>lib/groups.ts:54</small>"]
    n19["toGroup<br/><small>lib/groups.ts:27</small>"]
  end
  subgraph g7["lib/supabase/auth.ts"]
    n8["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n66["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g8["lib/supabase/env.ts"]
    n9["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n20["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g9["components/auth/AuthStatus.tsx"]
    n11["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g10["components/layout/AccountMenu.tsx"]
    n12["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n24["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g11["components/layout/MartletNavLinks.tsx"]
    n13["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n27["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n28["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g12["components/layout/ThemeSwitch.tsx"]
    n14["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g13["components/notifications/NotificationBell.tsx"]
    n15["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g14["lib/board.ts"]
    n16["isModerator<br/><small>lib/board.ts:163</small>"]
    n36["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g15["lib/supabase/server.ts"]
    n21["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g16["components/auth/SignOutButton.tsx"]
    n22["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g17["components/achievements/useEarned.ts"]
    n23["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n37["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g18["components/layout/useMenu.ts"]
    n25["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g19["lib/useColorMode.ts"]
    n26["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n30["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n31["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n32["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n39["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n40["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n44["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n56["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g20["components/layout/MoreNavItem.tsx"]
    n29["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n41["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n57["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g21["components/meetups/PhotoPurge.tsx"]
    n33["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g22["lib/notifications.ts"]
    n34["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n35["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n49["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n50["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n64["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g23["components/achievements/earn.ts"]
    n38["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n53["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n54["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n55["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g24["lib/custom-theme.ts"]
    n42["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n43["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n58["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n59["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n69["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n70["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n71["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n72["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n73["mix<br/><small>lib/custom-theme.ts:40</small>"]
    n74["shiftLightness<br/><small>lib/custom-theme.ts:68</small>"]
  end
  subgraph g25["app/creators/actions.ts"]
    n45["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g26["app/marketplace/actions.ts"]
    n46["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g27["app/meetups/[id]/photo-actions.ts"]
    n47["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g28["components/trends/actions.ts"]
    n48["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g29["lib/achievement-catalog.ts"]
    n51["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g30["app/achievements/actions.ts"]
    n52["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g31["lib/creators.ts"]
    n60["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
    n75["session<br/><small>lib/creators.ts:49</small>"]
  end
  subgraph g32["lib/marketplace.ts"]
    n61["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
    n76["session<br/><small>lib/marketplace.ts:40</small>"]
  end
  subgraph g33["lib/meetup-photos.ts"]
    n62["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
    n77["session<br/><small>lib/meetup-photos.ts:28</small>"]
  end
  subgraph g34["lib/trends.ts"]
    n63["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g35["lib/meetups.ts"]
    n65["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g36["lib/achievements.ts"]
    n67["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g37["lib/contrast.ts"]
    n68["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n0 --> n9
  n4 --> n2
  n4 --> n10
  n6 --> n11
  n6 --> n12
  n6 --> n13
  n6 --> n14
  n6 --> n15
  n6 --> n16
  n6 --> n8
  n6 --> n9
  n7 --> n17
  n7 --> n18
  n7 --> n19
  n7 --> n9
  n8 --> n20
  n8 --> n21
  n9 --> n20
  n11 --> n22
  n11 --> n9
  n12 --> n23
  n12 --> n24
  n12 --> n25
  n12 --> n26
  n13 --> n27
  n13 --> n28
  n13 --> n29
  n14 --> n30
  n14 --> n31
  n14 --> n26
  n14 --> n32
  n15 --> n33
  n15 --> n34
  n15 --> n35
  n15 --> n9
  n16 --> n36
  n17 --> n21
  n21 --> n20
  n23 --> n37
  n26 --> n38
  n26 --> n39
  n26 --> n40
  n29 --> n41
  n29 --> n25
  n31 --> n42
  n31 --> n43
  n31 --> n39
  n31 --> n44
  n32 --> n38
  n32 --> n39
  n33 --> n45
  n33 --> n46
  n33 --> n47
  n33 --> n48
  n34 --> n49
  n34 --> n50
  n34 --> n9
  n35 --> n49
  n35 --> n50
  n35 --> n9
  n36 --> n9
  n36 --> n21
  n37 --> n51
  n38 --> n52
  n38 --> n53
  n38 --> n54
  n38 --> n55
  n38 --> n51
  n40 --> n56
  n41 --> n57
  n42 --> n58
  n42 --> n59
  n45 --> n60
  n46 --> n61
  n47 --> n62
  n48 --> n63
  n49 --> n64
  n50 --> n65
  n50 --> n66
  n50 --> n9
  n50 --> n21
  n52 --> n51
  n52 --> n67
  n58 --> n68
  n59 --> n69
  n59 --> n70
  n59 --> n71
  n59 --> n72
  n59 --> n73
  n59 --> n74
  n60 --> n75
  n61 --> n76
  n62 --> n77
  n63 --> n9
  n63 --> n21
  n67 --> n9
  n67 --> n21
  n69 --> n68
  n69 --> n72
  n69 --> n74
  n70 --> n73
  n71 --> n72
  n71 --> n73
  n72 --> n74
  n75 --> n9
  n75 --> n21
  n76 --> n9
  n76 --> n21
  n77 --> n9
  n77 --> n21
  t0["+2 more"]:::faint
  n67 -.- t0
  t1["+1 more"]:::faint
  n68 -.- t1
  t2["+1 more"]:::faint
  n72 -.- t2
  t3["+2 more"]:::faint
  n73 -.- t3
  t4["+2 more"]:::faint
  n74 -.- t4
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/guide/links/page.tsx::LinksPage`

70 functions, 105 calls, 8 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/guide/links/page.tsx"]
    n0["LinksPage<br/><small>app/guide/links/page.tsx:8</small>"]
  end
  subgraph g1["components/feed/FeedViewToggle.tsx"]
    n1["FeedViewToggle<br/><small>components/feed/FeedViewToggle.tsx:12</small>"]
  end
  subgraph g2["components/guide/UsefulLinks.tsx"]
    n2["UsefulLinks<br/><small>components/guide/UsefulLinks.tsx:12</small>"]
  end
  subgraph g3["components/layout/MartletNav.tsx"]
    n3["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g4["components/auth/AuthStatus.tsx"]
    n4["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g5["components/layout/AccountMenu.tsx"]
    n5["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n14["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g6["components/layout/MartletNavLinks.tsx"]
    n6["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n17["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n18["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g7["components/layout/ThemeSwitch.tsx"]
    n7["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g8["components/notifications/NotificationBell.tsx"]
    n8["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g9["lib/board.ts"]
    n9["isModerator<br/><small>lib/board.ts:163</small>"]
    n26["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g10["lib/supabase/auth.ts"]
    n10["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n58["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g11["lib/supabase/env.ts"]
    n11["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n27["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g12["components/auth/SignOutButton.tsx"]
    n12["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g13["components/achievements/useEarned.ts"]
    n13["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n29["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g14["components/layout/useMenu.ts"]
    n15["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g15["lib/useColorMode.ts"]
    n16["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n20["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n21["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n22["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n31["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n32["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n36["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n48["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g16["components/layout/MoreNavItem.tsx"]
    n19["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n33["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n49["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g17["components/meetups/PhotoPurge.tsx"]
    n23["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g18["lib/notifications.ts"]
    n24["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n25["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n41["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n42["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n56["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g19["lib/supabase/server.ts"]
    n28["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g20["components/achievements/earn.ts"]
    n30["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n45["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n46["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n47["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g21["lib/custom-theme.ts"]
    n34["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n35["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n50["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n51["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n61["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n62["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n63["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n64["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n65["mix<br/><small>lib/custom-theme.ts:40</small>"]
    n66["shiftLightness<br/><small>lib/custom-theme.ts:68</small>"]
  end
  subgraph g22["app/creators/actions.ts"]
    n37["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g23["app/marketplace/actions.ts"]
    n38["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g24["app/meetups/[id]/photo-actions.ts"]
    n39["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g25["components/trends/actions.ts"]
    n40["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g26["lib/achievement-catalog.ts"]
    n43["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g27["app/achievements/actions.ts"]
    n44["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g28["lib/creators.ts"]
    n52["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
    n67["session<br/><small>lib/creators.ts:49</small>"]
  end
  subgraph g29["lib/marketplace.ts"]
    n53["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
    n68["session<br/><small>lib/marketplace.ts:40</small>"]
  end
  subgraph g30["lib/meetup-photos.ts"]
    n54["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
    n69["session<br/><small>lib/meetup-photos.ts:28</small>"]
  end
  subgraph g31["lib/trends.ts"]
    n55["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g32["lib/meetups.ts"]
    n57["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g33["lib/achievements.ts"]
    n59["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g34["lib/contrast.ts"]
    n60["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n3 --> n4
  n3 --> n5
  n3 --> n6
  n3 --> n7
  n3 --> n8
  n3 --> n9
  n3 --> n10
  n3 --> n11
  n4 --> n12
  n4 --> n11
  n5 --> n13
  n5 --> n14
  n5 --> n15
  n5 --> n16
  n6 --> n17
  n6 --> n18
  n6 --> n19
  n7 --> n20
  n7 --> n21
  n7 --> n16
  n7 --> n22
  n8 --> n23
  n8 --> n24
  n8 --> n25
  n8 --> n11
  n9 --> n26
  n10 --> n27
  n10 --> n28
  n11 --> n27
  n13 --> n29
  n16 --> n30
  n16 --> n31
  n16 --> n32
  n19 --> n33
  n19 --> n15
  n21 --> n34
  n21 --> n35
  n21 --> n31
  n21 --> n36
  n22 --> n30
  n22 --> n31
  n23 --> n37
  n23 --> n38
  n23 --> n39
  n23 --> n40
  n24 --> n41
  n24 --> n42
  n24 --> n11
  n25 --> n41
  n25 --> n42
  n25 --> n11
  n26 --> n11
  n26 --> n28
  n28 --> n27
  n29 --> n43
  n30 --> n44
  n30 --> n45
  n30 --> n46
  n30 --> n47
  n30 --> n43
  n32 --> n48
  n33 --> n49
  n34 --> n50
  n34 --> n51
  n37 --> n52
  n38 --> n53
  n39 --> n54
  n40 --> n55
  n41 --> n56
  n42 --> n57
  n42 --> n58
  n42 --> n11
  n42 --> n28
  n44 --> n43
  n44 --> n59
  n50 --> n60
  n51 --> n61
  n51 --> n62
  n51 --> n63
  n51 --> n64
  n51 --> n65
  n51 --> n66
  n52 --> n67
  n53 --> n68
  n54 --> n69
  n55 --> n11
  n55 --> n28
  n59 --> n11
  n59 --> n28
  n61 --> n60
  n61 --> n64
  n61 --> n66
  n62 --> n65
  n63 --> n64
  n63 --> n65
  n64 --> n66
  n67 --> n11
  n67 --> n28
  n68 --> n11
  n68 --> n28
  n69 --> n11
  n69 --> n28
  t0["+2 more"]:::faint
  n59 -.- t0
  t1["+1 more"]:::faint
  n60 -.- t1
  t2["+1 more"]:::faint
  n64 -.- t2
  t3["+2 more"]:::faint
  n65 -.- t3
  t4["+2 more"]:::faint
  n66 -.- t4
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/guide/page.tsx::GuidePage`

70 functions, 105 calls, 8 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/guide/page.tsx"]
    n0["GuidePage<br/><small>app/guide/page.tsx:8</small>"]
  end
  subgraph g1["components/guide/GuideBrowser.tsx"]
    n1["GuideBrowser<br/><small>components/guide/GuideBrowser.tsx:8</small>"]
  end
  subgraph g2["components/guide/UsefulLinks.tsx"]
    n2["UsefulLinks<br/><small>components/guide/UsefulLinks.tsx:12</small>"]
  end
  subgraph g3["components/layout/MartletNav.tsx"]
    n3["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g4["components/auth/AuthStatus.tsx"]
    n4["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g5["components/layout/AccountMenu.tsx"]
    n5["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n14["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g6["components/layout/MartletNavLinks.tsx"]
    n6["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n17["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n18["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g7["components/layout/ThemeSwitch.tsx"]
    n7["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g8["components/notifications/NotificationBell.tsx"]
    n8["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g9["lib/board.ts"]
    n9["isModerator<br/><small>lib/board.ts:163</small>"]
    n26["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g10["lib/supabase/auth.ts"]
    n10["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n58["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g11["lib/supabase/env.ts"]
    n11["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n27["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g12["components/auth/SignOutButton.tsx"]
    n12["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g13["components/achievements/useEarned.ts"]
    n13["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n29["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g14["components/layout/useMenu.ts"]
    n15["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g15["lib/useColorMode.ts"]
    n16["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n20["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n21["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n22["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n31["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n32["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n36["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n48["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g16["components/layout/MoreNavItem.tsx"]
    n19["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n33["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n49["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g17["components/meetups/PhotoPurge.tsx"]
    n23["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g18["lib/notifications.ts"]
    n24["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n25["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n41["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n42["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n56["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g19["lib/supabase/server.ts"]
    n28["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g20["components/achievements/earn.ts"]
    n30["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n45["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n46["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n47["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g21["lib/custom-theme.ts"]
    n34["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n35["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n50["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n51["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n61["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n62["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n63["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n64["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n65["mix<br/><small>lib/custom-theme.ts:40</small>"]
    n66["shiftLightness<br/><small>lib/custom-theme.ts:68</small>"]
  end
  subgraph g22["app/creators/actions.ts"]
    n37["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g23["app/marketplace/actions.ts"]
    n38["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g24["app/meetups/[id]/photo-actions.ts"]
    n39["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g25["components/trends/actions.ts"]
    n40["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g26["lib/achievement-catalog.ts"]
    n43["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g27["app/achievements/actions.ts"]
    n44["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g28["lib/creators.ts"]
    n52["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
    n67["session<br/><small>lib/creators.ts:49</small>"]
  end
  subgraph g29["lib/marketplace.ts"]
    n53["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
    n68["session<br/><small>lib/marketplace.ts:40</small>"]
  end
  subgraph g30["lib/meetup-photos.ts"]
    n54["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
    n69["session<br/><small>lib/meetup-photos.ts:28</small>"]
  end
  subgraph g31["lib/trends.ts"]
    n55["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g32["lib/meetups.ts"]
    n57["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g33["lib/achievements.ts"]
    n59["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g34["lib/contrast.ts"]
    n60["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n3 --> n4
  n3 --> n5
  n3 --> n6
  n3 --> n7
  n3 --> n8
  n3 --> n9
  n3 --> n10
  n3 --> n11
  n4 --> n12
  n4 --> n11
  n5 --> n13
  n5 --> n14
  n5 --> n15
  n5 --> n16
  n6 --> n17
  n6 --> n18
  n6 --> n19
  n7 --> n20
  n7 --> n21
  n7 --> n16
  n7 --> n22
  n8 --> n23
  n8 --> n24
  n8 --> n25
  n8 --> n11
  n9 --> n26
  n10 --> n27
  n10 --> n28
  n11 --> n27
  n13 --> n29
  n16 --> n30
  n16 --> n31
  n16 --> n32
  n19 --> n33
  n19 --> n15
  n21 --> n34
  n21 --> n35
  n21 --> n31
  n21 --> n36
  n22 --> n30
  n22 --> n31
  n23 --> n37
  n23 --> n38
  n23 --> n39
  n23 --> n40
  n24 --> n41
  n24 --> n42
  n24 --> n11
  n25 --> n41
  n25 --> n42
  n25 --> n11
  n26 --> n11
  n26 --> n28
  n28 --> n27
  n29 --> n43
  n30 --> n44
  n30 --> n45
  n30 --> n46
  n30 --> n47
  n30 --> n43
  n32 --> n48
  n33 --> n49
  n34 --> n50
  n34 --> n51
  n37 --> n52
  n38 --> n53
  n39 --> n54
  n40 --> n55
  n41 --> n56
  n42 --> n57
  n42 --> n58
  n42 --> n11
  n42 --> n28
  n44 --> n43
  n44 --> n59
  n50 --> n60
  n51 --> n61
  n51 --> n62
  n51 --> n63
  n51 --> n64
  n51 --> n65
  n51 --> n66
  n52 --> n67
  n53 --> n68
  n54 --> n69
  n55 --> n11
  n55 --> n28
  n59 --> n11
  n59 --> n28
  n61 --> n60
  n61 --> n64
  n61 --> n66
  n62 --> n65
  n63 --> n64
  n63 --> n65
  n64 --> n66
  n67 --> n11
  n67 --> n28
  n68 --> n11
  n68 --> n28
  n69 --> n11
  n69 --> n28
  t0["+2 more"]:::faint
  n59 -.- t0
  t1["+1 more"]:::faint
  n60 -.- t1
  t2["+1 more"]:::faint
  n64 -.- t2
  t3["+2 more"]:::faint
  n65 -.- t3
  t4["+2 more"]:::faint
  n66 -.- t4
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/landmarks/[id]/page.tsx::LandmarkPage`

80 functions, 113 calls, 26 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/landmarks/[id]/page.tsx"]
    n0["LandmarkPage<br/><small>app/landmarks/[id]/page.tsx:25</small>"]
  end
  subgraph g1["components/forms/meetup-viewer.ts"]
    n1["getMeetupViewer<br/><small>components/forms/meetup-viewer.ts:5</small>"]
  end
  subgraph g2["components/landmarks/LandmarkGallery.tsx"]
    n2["LandmarkGallery<br/><small>components/landmarks/LandmarkGallery.tsx:30</small>"]
    n15["LandmarkGallery.openAt<br/><small>components/landmarks/LandmarkGallery.tsx:39</small>"]
    n36["reducedMotion<br/><small>components/landmarks/LandmarkGallery.tsx:13</small>"]
  end
  subgraph g3["components/landmarks/UnlockForm.tsx"]
    n3["UnlockForm<br/><small>components/landmarks/UnlockForm.tsx:20</small>"]
    n20["UnlockForm.onFileChange<br/><small>components/landmarks/UnlockForm.tsx:43</small>"]
  end
  subgraph g4["components/layout/MartletNav.tsx"]
    n4["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g5["components/map/MeetupLocationMap.tsx"]
    n5["MeetupLocationMap<br/><small>components/map/MeetupLocationMap.tsx:32</small>"]
    n28["MapLibreLocationMap<br/><small>components/map/MeetupLocationMap.tsx:36</small>"]
    n59["MapLibreLocationMap.stopOrbit<br/><small>components/map/MeetupLocationMap.tsx:112</small>"]
  end
  subgraph g6["components/map/landmark-style.ts"]
    n6["landmarkZoom<br/><small>components/map/landmark-style.ts:7</small>"]
  end
  subgraph g7["components/moderation/LocationEditor.tsx"]
    n7["LocationEditor<br/><small>components/moderation/LocationEditor.tsx:25</small>"]
  end
  subgraph g8["lib/board.ts"]
    n8["isModerator<br/><small>lib/board.ts:163</small>"]
    n30["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g9["lib/landmarks.ts"]
    n9["getLandmark<br/><small>lib/landmarks.ts:122</small>"]
    n10["listLandmarkPhotos<br/><small>lib/landmarks.ts:188</small>"]
    n31["currentUserId<br/><small>lib/landmarks.ts:58</small>"]
    n32["signPhotos<br/><small>lib/landmarks.ts:71</small>"]
    n33["toPhoto<br/><small>lib/landmarks.ts:78</small>"]
    n34["unlockCounts<br/><small>lib/landmarks.ts:63</small>"]
  end
  subgraph g10["lib/study-rooms.ts"]
    n11["studyRoomBookingFor<br/><small>lib/study-rooms.ts:19</small>"]
  end
  subgraph g11["lib/supabase/env.ts"]
    n12["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n13["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g12["lib/supabase/server.ts"]
    n14["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g13["components/landmarks/LandmarkPhotoViewer.tsx"]
    n16["LandmarkPhotoViewer<br/><small>components/landmarks/LandmarkPhotoViewer.tsx:23</small>"]
    n37["LandmarkPhotoViewer.go<br/><small>components/landmarks/LandmarkPhotoViewer.tsx:55</small>"]
  end
  subgraph g14["components/landmarks/useShakeReveal.ts"]
    n17["useShakeReveal<br/><small>components/landmarks/useShakeReveal.ts:15</small>"]
    n40["isRevealed<br/><small>components/landmarks/useShakeReveal.ts:11</small>"]
    n41["key<br/><small>components/landmarks/useShakeReveal.ts:8</small>"]
  end
  subgraph g15["components/achievements/earn.ts"]
    n18["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n39["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n71["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n72["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g16["components/forms/FilePreview.tsx"]
    n19["FilePreview<br/><small>components/forms/FilePreview.tsx:10</small>"]
  end
  subgraph g17["components/auth/AuthStatus.tsx"]
    n21["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g18["components/layout/AccountMenu.tsx"]
    n22["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n44["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g19["components/layout/MartletNavLinks.tsx"]
    n23["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n47["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n48["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g20["components/layout/ThemeSwitch.tsx"]
    n24["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g21["components/notifications/NotificationBell.tsx"]
    n25["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g22["lib/supabase/auth.ts"]
    n26["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g23["components/map/GoogleLocationMap.tsx"]
    n27["GoogleLocationMap<br/><small>components/map/GoogleLocationMap.tsx:9</small>"]
    n56["GoogleLocationMap.stop<br/><small>components/map/GoogleLocationMap.tsx:94</small>"]
  end
  subgraph g24["components/map/map-config.ts"]
    n29["createCampusMap<br/><small>components/map/map-config.ts:23</small>"]
  end
  subgraph g25["lib/mock-landmarks.ts"]
    n35["getMockLandmarks<br/><small>lib/mock-landmarks.ts:7</small>"]
  end
  subgraph g26["components/landmarks/usePhotoZoom.ts"]
    n38["usePhotoZoom<br/><small>components/landmarks/usePhotoZoom.ts:13</small>"]
  end
  subgraph g27["components/auth/SignOutButton.tsx"]
    n42["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g28["components/achievements/useEarned.ts"]
    n43["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n74["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g29["components/layout/useMenu.ts"]
    n45["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g30["lib/useColorMode.ts"]
    n46["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n50["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n51["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n52["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n75["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n76["resolve<br/><small>lib/useColorMode.ts:52</small>"]
  end
  subgraph g31["components/layout/MoreNavItem.tsx"]
    n49["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n77["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
  end
  subgraph g32["components/meetups/PhotoPurge.tsx"]
    n53["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g33["lib/notifications.ts"]
    n54["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n55["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
  end
  subgraph g34["components/map/ShowMeAndPlaceButton.tsx"]
    n57["ShowMeAndPlaceButton<br/><small>components/map/ShowMeAndPlaceButton.tsx:23</small>"]
  end
  subgraph g35["lib/google-maps.ts"]
    n58["loadGoogleLibrary<br/><small>lib/google-maps.ts:11</small>"]
  end
  subgraph g36["components/map/map-mode.ts"]
    n60["initialMapStyle<br/><small>components/map/map-mode.ts:14</small>"]
    n61["trackMapStyle<br/><small>components/map/map-mode.ts:17</small>"]
    n62["useMapColorMode<br/><small>components/map/map-mode.ts:23</small>"]
  end
  subgraph g37["components/map/mcgill-buildings.ts"]
    n63["showMcgillBuildings<br/><small>components/map/mcgill-buildings.ts:18</small>"]
  end
  subgraph g38["components/map/meetup-3d.ts"]
    n64["addBeacon<br/><small>components/map/meetup-3d.ts:23</small>"]
    n65["removeBeacon<br/><small>components/map/meetup-3d.ts:47</small>"]
    n66["setRotateTilt<br/><small>components/map/meetup-3d.ts:73</small>"]
    n67["startOrbit<br/><small>components/map/meetup-3d.ts:53</small>"]
  end
  subgraph g39["components/map/pixel-markers.ts"]
    n68["meetupMarker<br/><small>components/map/pixel-markers.ts:32</small>"]
    n69["placeMarker<br/><small>components/map/pixel-markers.ts:24</small>"]
  end
  subgraph g40["app/achievements/actions.ts"]
    n70["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g41["lib/achievement-catalog.ts"]
    n73["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g42["lib/custom-theme.ts"]
    n78["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n79["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n0 --> n9
  n0 --> n10
  n0 --> n11
  n0 --> n12
  n1 --> n13
  n1 --> n14
  n2 --> n15
  n2 --> n16
  n2 --> n17
  n3 --> n18
  n3 --> n19
  n3 --> n20
  n4 --> n21
  n4 --> n22
  n4 --> n23
  n4 --> n24
  n4 --> n25
  n4 --> n8
  n4 --> n26
  n4 --> n12
  n5 --> n27
  n5 --> n28
  n7 --> n29
  n8 --> n30
  n9 --> n31
  n9 --> n32
  n9 --> n33
  n9 --> n34
  n9 --> n35
  n9 --> n12
  n9 --> n14
  n10 --> n31
  n10 --> n32
  n10 --> n33
  n10 --> n12
  n10 --> n14
  n12 --> n13
  n14 --> n13
  n15 --> n36
  n16 --> n37
  n16 --> n38
  n17 --> n39
  n17 --> n40
  n17 --> n41
  n21 --> n42
  n21 --> n12
  n22 --> n43
  n22 --> n44
  n22 --> n45
  n22 --> n46
  n23 --> n47
  n23 --> n48
  n23 --> n49
  n24 --> n50
  n24 --> n51
  n24 --> n46
  n24 --> n52
  n25 --> n53
  n25 --> n54
  n25 --> n55
  n25 --> n12
  n26 --> n13
  n26 --> n14
  n27 --> n56
  n27 --> n57
  n27 --> n58
  n28 --> n59
  n28 --> n57
  n28 --> n60
  n28 --> n61
  n28 --> n62
  n28 --> n63
  n28 --> n64
  n28 --> n65
  n28 --> n66
  n28 --> n67
  n28 --> n68
  n28 --> n69
  n29 --> n60
  n29 --> n61
  n29 --> n63
  n30 --> n12
  n30 --> n14
  n39 --> n70
  n39 --> n18
  n39 --> n71
  n39 --> n72
  n39 --> n73
  n40 --> n41
  n43 --> n74
  n46 --> n39
  n46 --> n75
  n46 --> n76
  n49 --> n77
  n49 --> n45
  n51 --> n78
  n51 --> n79
  n51 --> n75
  n52 --> n39
  n52 --> n75
  n54 --> n12
  n55 --> n12
  n62 --> n50
  n70 --> n73
  n74 --> n73
  t0["+1 more"]:::faint
  n51 -.- t0
  t1["+4 more"]:::faint
  n53 -.- t1
  t2["+2 more"]:::faint
  n54 -.- t2
  t3["+2 more"]:::faint
  n55 -.- t3
  t4["+1 more"]:::faint
  n57 -.- t4
  t5["+2 more"]:::faint
  n60 -.- t5
  t6["+1 more"]:::faint
  n61 -.- t6
  t7["+1 more"]:::faint
  n62 -.- t7
  t8["+1 more"]:::faint
  n63 -.- t8
  t9["+2 more"]:::faint
  n64 -.- t9
  t10["+2 more"]:::faint
  n68 -.- t10
  t11["+2 more"]:::faint
  n69 -.- t11
  t12["+1 more"]:::faint
  n70 -.- t12
  t13["+1 more"]:::faint
  n76 -.- t13
  t14["+1 more"]:::faint
  n77 -.- t14
  t15["+2 more"]:::faint
  n78 -.- t15
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/landmarks/page.tsx::LandmarksPage`

80 functions, 107 calls, 22 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/landmarks/page.tsx"]
    n0["LandmarksPage<br/><small>app/landmarks/page.tsx:12</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n1["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["components/map/LandmarkMap.tsx"]
    n2["LandmarkMap<br/><small>components/map/LandmarkMap.tsx:31</small>"]
    n13["LandmarkMap.spacePins<br/><small>components/map/LandmarkMap.tsx:72</small>"]
    n14["isWide<br/><small>components/map/LandmarkMap.tsx:24</small>"]
    n15["reducedMotion<br/><small>components/map/LandmarkMap.tsx:25</small>"]
  end
  subgraph g3["lib/landmarks.ts"]
    n3["listLandmarks<br/><small>lib/landmarks.ts:96</small>"]
    n27["currentUserId<br/><small>lib/landmarks.ts:58</small>"]
    n28["unlockCounts<br/><small>lib/landmarks.ts:63</small>"]
  end
  subgraph g4["lib/supabase/env.ts"]
    n4["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n31["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g5["components/auth/AuthStatus.tsx"]
    n5["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g6["components/layout/AccountMenu.tsx"]
    n6["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n34["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g7["components/layout/MartletNavLinks.tsx"]
    n7["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n37["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n38["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g8["components/layout/ThemeSwitch.tsx"]
    n8["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g9["components/notifications/NotificationBell.tsx"]
    n9["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g10["lib/board.ts"]
    n10["isModerator<br/><small>lib/board.ts:163</small>"]
    n46["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g11["lib/supabase/auth.ts"]
    n11["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g12["components/map/GoogleOverviewMap.tsx"]
    n12["GoogleOverviewMap<br/><small>components/map/GoogleOverviewMap.tsx:15</small>"]
    n47["GoogleOverviewMap.open<br/><small>components/map/GoogleOverviewMap.tsx:55</small>"]
  end
  subgraph g13["components/map/landmark-markers.ts"]
    n16["landmarkMarker<br/><small>components/map/landmark-markers.ts:12</small>"]
    n17["landmarkPopupContent<br/><small>components/map/landmark-markers.ts:28</small>"]
  end
  subgraph g14["components/map/landmark-overview.ts"]
    n18["addOverviewBuildings<br/><small>components/map/landmark-overview.ts:22</small>"]
    n19["fitLandmarkOverview<br/><small>components/map/landmark-overview.ts:8</small>"]
    n49["spaceOverviewPins<br/><small>components/map/landmark-overview.ts:56</small>"]
  end
  subgraph g15["components/map/landmark-style.ts"]
    n20["landmarkZoom<br/><small>components/map/landmark-style.ts:7</small>"]
  end
  subgraph g16["components/map/landmark-tower.ts"]
    n21["towerSvg<br/><small>components/map/landmark-tower.ts:137</small>"]
    n22["towerTier<br/><small>components/map/landmark-tower.ts:17</small>"]
    n50["towerCells<br/><small>components/map/landmark-tower.ts:128</small>"]
    n52["grid<br/><small>components/map/landmark-tower.ts:121</small>"]
    n77["towerGrid<br/><small>components/map/landmark-tower.ts:41</small>"]
  end
  subgraph g17["components/map/map-achievements.ts"]
    n23["openedLandmark<br/><small>components/map/map-achievements.ts:18</small>"]
    n24["watchMapAngle<br/><small>components/map/map-achievements.ts:28</small>"]
    n56["metresFromCampus<br/><small>components/map/map-achievements.ts:10</small>"]
  end
  subgraph g18["components/map/map-config.ts"]
    n25["createCampusMap<br/><small>components/map/map-config.ts:23</small>"]
  end
  subgraph g19["components/map/map-mode.ts"]
    n26["useMapColorMode<br/><small>components/map/map-mode.ts:23</small>"]
    n57["initialMapStyle<br/><small>components/map/map-mode.ts:14</small>"]
    n58["trackMapStyle<br/><small>components/map/map-mode.ts:17</small>"]
  end
  subgraph g20["lib/mock-landmarks.ts"]
    n29["getMockLandmarks<br/><small>lib/mock-landmarks.ts:7</small>"]
  end
  subgraph g21["lib/supabase/server.ts"]
    n30["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g22["components/auth/SignOutButton.tsx"]
    n32["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g23["components/achievements/useEarned.ts"]
    n33["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n61["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g24["components/layout/useMenu.ts"]
    n35["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g25["lib/useColorMode.ts"]
    n36["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n40["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n41["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n42["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n62["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n63["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n67["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
  end
  subgraph g26["components/layout/MoreNavItem.tsx"]
    n39["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n64["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
  end
  subgraph g27["components/meetups/PhotoPurge.tsx"]
    n43["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g28["lib/notifications.ts"]
    n44["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n45["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n72["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n73["notificationClient<br/><small>lib/notifications.ts:31</small>"]
  end
  subgraph g29["lib/google-maps.ts"]
    n48["loadGoogleLibrary<br/><small>lib/google-maps.ts:11</small>"]
  end
  subgraph g30["components/map/popup-content.ts"]
    n51["buildPopup<br/><small>components/map/popup-content.ts:24</small>"]
    n76["buildPopup.el<br/><small>components/map/popup-content.ts:25</small>"]
  end
  subgraph g31["components/achievements/earn.ts"]
    n53["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n54["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n55["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
    n79["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
  end
  subgraph g32["components/map/mcgill-buildings.ts"]
    n59["showMcgillBuildings<br/><small>components/map/mcgill-buildings.ts:18</small>"]
  end
  subgraph g33["components/map/map-style.ts"]
    n60["styleForMode<br/><small>components/map/map-style.ts:18</small>"]
  end
  subgraph g34["lib/custom-theme.ts"]
    n65["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n66["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
  end
  subgraph g35["app/creators/actions.ts"]
    n68["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g36["app/marketplace/actions.ts"]
    n69["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g37["app/meetups/[id]/photo-actions.ts"]
    n70["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g38["components/trends/actions.ts"]
    n71["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g39["components/map/popup-bird.ts"]
    n74["birdColor<br/><small>components/map/popup-bird.ts:22</small>"]
    n75["birdIcon<br/><small>components/map/popup-bird.ts:93</small>"]
  end
  subgraph g40["app/achievements/actions.ts"]
    n78["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n1 --> n11
  n1 --> n4
  n2 --> n12
  n2 --> n13
  n2 --> n14
  n2 --> n15
  n2 --> n16
  n2 --> n17
  n2 --> n18
  n2 --> n19
  n2 --> n20
  n2 --> n21
  n2 --> n22
  n2 --> n23
  n2 --> n24
  n2 --> n25
  n2 --> n26
  n3 --> n27
  n3 --> n28
  n3 --> n29
  n3 --> n4
  n3 --> n30
  n4 --> n31
  n5 --> n32
  n5 --> n4
  n6 --> n33
  n6 --> n34
  n6 --> n35
  n6 --> n36
  n7 --> n37
  n7 --> n38
  n7 --> n39
  n8 --> n40
  n8 --> n41
  n8 --> n36
  n8 --> n42
  n9 --> n43
  n9 --> n44
  n9 --> n45
  n9 --> n4
  n10 --> n46
  n11 --> n31
  n11 --> n30
  n12 --> n47
  n12 --> n48
  n13 --> n49
  n16 --> n50
  n16 --> n21
  n16 --> n22
  n17 --> n51
  n21 --> n52
  n23 --> n53
  n23 --> n54
  n23 --> n55
  n23 --> n56
  n25 --> n57
  n25 --> n58
  n25 --> n59
  n26 --> n60
  n26 --> n40
  n30 --> n31
  n33 --> n61
  n36 --> n53
  n36 --> n62
  n36 --> n63
  n39 --> n64
  n39 --> n35
  n41 --> n65
  n41 --> n66
  n41 --> n62
  n41 --> n67
  n42 --> n53
  n42 --> n62
  n43 --> n68
  n43 --> n69
  n43 --> n70
  n43 --> n71
  n44 --> n72
  n44 --> n73
  n44 --> n4
  n45 --> n72
  n45 --> n73
  n45 --> n4
  n46 --> n4
  n46 --> n30
  n50 --> n52
  n51 --> n74
  n51 --> n75
  n51 --> n76
  n52 --> n77
  n53 --> n78
  n53 --> n79
  n53 --> n54
  n53 --> n55
  n57 --> n60
  n73 --> n4
  n73 --> n30
  t0["+1 more"]:::faint
  n53 -.- t0
  t1["+1 more"]:::faint
  n57 -.- t1
  t2["+1 more"]:::faint
  n58 -.- t2
  t3["+1 more"]:::faint
  n59 -.- t3
  t4["+1 more"]:::faint
  n61 -.- t4
  t5["+1 more"]:::faint
  n63 -.- t5
  t6["+1 more"]:::faint
  n64 -.- t6
  t7["+2 more"]:::faint
  n65 -.- t7
  t8["+1 more"]:::faint
  n68 -.- t8
  t9["+1 more"]:::faint
  n69 -.- t9
  t10["+1 more"]:::faint
  n70 -.- t10
  t11["+1 more"]:::faint
  n71 -.- t11
  t12["+1 more"]:::faint
  n72 -.- t12
  t13["+2 more"]:::faint
  n73 -.- t13
  t14["+3 more"]:::faint
  n75 -.- t14
  t15["+1 more"]:::faint
  n77 -.- t15
  t16["+2 more"]:::faint
  n78 -.- t16
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/layout.tsx::RootLayout`

69 functions, 104 calls

```mermaid
flowchart LR
  subgraph g0["app/layout.tsx"]
    n0["RootLayout<br/><small>app/layout.tsx:24</small>"]
  end
  subgraph g1["components/achievements/AchievementToaster.tsx"]
    n1["AchievementToaster<br/><small>components/achievements/AchievementToaster.tsx:21</small>"]
  end
  subgraph g2["components/layout/FooterVisibility.tsx"]
    n2["FooterVisibility<br/><small>components/layout/FooterVisibility.tsx:6</small>"]
  end
  subgraph g3["components/layout/MartletFooter.tsx"]
    n3["MartletFooter<br/><small>components/layout/MartletFooter.tsx:32</small>"]
  end
  subgraph g4["components/martlet/FlyingMartlet.tsx"]
    n4["FlyingMartlet<br/><small>components/martlet/FlyingMartlet.tsx:47</small>"]
    n10["FlyingMartlet.dock<br/><small>components/martlet/FlyingMartlet.tsx:105</small>"]
    n11["FlyingMartlet.freeze<br/><small>components/martlet/FlyingMartlet.tsx:96</small>"]
    n12["FlyingMartlet.lanePosition<br/><small>components/martlet/FlyingMartlet.tsx:154</small>"]
    n13["FlyingMartlet.limit<br/><small>components/martlet/FlyingMartlet.tsx:81</small>"]
    n14["FlyingMartlet.run<br/><small>components/martlet/FlyingMartlet.tsx:123</small>"]
    n15["FlyingMartlet.showTip<br/><small>components/martlet/FlyingMartlet.tsx:371</small>"]
    n16["FlyingMartlet.stop<br/><small>components/martlet/FlyingMartlet.tsx:85</small>"]
    n17["FlyingMartlet.tail<br/><small>components/martlet/FlyingMartlet.tsx:414</small>"]
    n18["FlyingMartlet.wait<br/><small>components/martlet/FlyingMartlet.tsx:393</small>"]
    n34["FlyingMartlet.park<br/><small>components/martlet/FlyingMartlet.tsx:90</small>"]
    n36["edgeAlignment<br/><small>components/martlet/FlyingMartlet.tsx:19</small>"]
    n37["pickFrom<br/><small>components/martlet/FlyingMartlet.tsx:13</small>"]
  end
  subgraph g5["components/martlet/MartyTour.tsx"]
    n5["MartyTour<br/><small>components/martlet/MartyTour.tsx:43</small>"]
    n22["MartyTour.update<br/><small>components/martlet/MartyTour.tsx:79</small>"]
    n23["findTarget<br/><small>components/martlet/MartyTour.tsx:29</small>"]
    n24["steps<br/><small>components/martlet/MartyTour.tsx:15</small>"]
  end
  subgraph g6["components/seasons/SeasonalScene.tsx"]
    n6["SeasonalScene<br/><small>components/seasons/SeasonalScene.tsx:137</small>"]
    n25["FallScene<br/><small>components/seasons/SeasonalScene.tsx:162</small>"]
    n26["NewYearScene<br/><small>components/seasons/SeasonalScene.tsx:674</small>"]
    n27["SummerScene<br/><small>components/seasons/SeasonalScene.tsx:508</small>"]
    n28["WinterScene<br/><small>components/seasons/SeasonalScene.tsx:368</small>"]
    n39["FallScene.addToPile<br/><small>components/seasons/SeasonalScene.tsx:179</small>"]
    n40["FallScene.land<br/><small>components/seasons/SeasonalScene.tsx:217</small>"]
    n41["FallScene.settle<br/><small>components/seasons/SeasonalScene.tsx:226</small>"]
    n42["FallScene.sweep<br/><small>components/seasons/SeasonalScene.tsx:233</small>"]
    n43["PixelSprite<br/><small>components/seasons/SeasonalScene.tsx:129</small>"]
    n44["bottomSlots<br/><small>components/seasons/SeasonalScene.tsx:40</small>"]
    n45["readMarty<br/><small>components/seasons/SeasonalScene.tsx:48</small>"]
    n46["reducedMotion<br/><small>components/seasons/SeasonalScene.tsx:37</small>"]
    n47["useBurrow<br/><small>components/seasons/SeasonalScene.tsx:84</small>"]
    n48["useFrameLoop<br/><small>components/seasons/SeasonalScene.tsx:59</small>"]
    n49["NewYearScene.addPocket<br/><small>components/seasons/SeasonalScene.tsx:687</small>"]
    n50["NewYearScene.burstCoins<br/><small>components/seasons/SeasonalScene.tsx:695</small>"]
    n51["NewYearScene.open<br/><small>components/seasons/SeasonalScene.tsx:743</small>"]
    n52["NewYearScene.pocketLanded<br/><small>components/seasons/SeasonalScene.tsx:733</small>"]
    n53["pickDrifter<br/><small>components/seasons/SeasonalScene.tsx:648</small>"]
    n54["SummerScene.addDuck<br/><small>components/seasons/SeasonalScene.tsx:516</small>"]
    n55["SummerScene.land<br/><small>components/seasons/SeasonalScene.tsx:539</small>"]
    n56["SummerScene.pop<br/><small>components/seasons/SeasonalScene.tsx:545</small>"]
    n57["WinterScene.melt<br/><small>components/seasons/SeasonalScene.tsx:401</small>"]
    n58["WinterScene.smash<br/><small>components/seasons/SeasonalScene.tsx:407</small>"]
    n63["FallScene.nearestPile<br/><small>components/seasons/SeasonalScene.tsx:187</small>"]
  end
  subgraph g7["components/achievements/AchievementIcon.tsx"]
    n7["AchievementIcon<br/><small>components/achievements/AchievementIcon.tsx:3</small>"]
  end
  subgraph g8["components/achievements/earn.ts"]
    n8["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n30["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n31["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n32["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g9["lib/achievement-catalog.ts"]
    n9["getAchievement<br/><small>lib/achievement-catalog.ts:86</small>"]
    n33["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g10["components/martlet/FlyingMartletSprite.tsx"]
    n19["FlyingMartletSprite<br/><small>components/martlet/FlyingMartletSprite.tsx:7</small>"]
  end
  subgraph g11["components/martlet/MartletNest.tsx"]
    n20["MartletNest<br/><small>components/martlet/MartletNest.tsx:7</small>"]
    n21["MartletZzz<br/><small>components/martlet/MartletNest.tsx:26</small>"]
  end
  subgraph g12["app/achievements/actions.ts"]
    n29["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g13["components/martlet/martlet-hops.ts"]
    n35["martletHopGroup<br/><small>components/martlet/martlet-hops.ts:6</small>"]
    n60["martletHopGroup.keyframes<br/><small>components/martlet/martlet-hops.ts:56</small>"]
    n61["martletHopGroup.trackPosition<br/><small>components/martlet/martlet-hops.ts:16</small>"]
    n62["martletHopGroup.withinTrack<br/><small>components/martlet/martlet-hops.ts:17</small>"]
  end
  subgraph g14["components/martlet/nest-pixels.ts"]
    n38["nestPaths<br/><small>components/martlet/nest-pixels.ts:115</small>"]
  end
  subgraph g15["lib/achievements.ts"]
    n59["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
    n64["isMissingTable<br/><small>lib/achievements.ts:21</small>"]
    n65["sessionUserId<br/><small>lib/achievements.ts:23</small>"]
  end
  subgraph g16["lib/supabase/env.ts"]
    n66["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n68["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g17["lib/supabase/server.ts"]
    n67["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n4 --> n10
  n4 --> n11
  n4 --> n12
  n4 --> n13
  n4 --> n14
  n4 --> n15
  n4 --> n16
  n4 --> n17
  n4 --> n18
  n4 --> n19
  n4 --> n20
  n4 --> n21
  n5 --> n8
  n5 --> n19
  n5 --> n22
  n5 --> n23
  n5 --> n24
  n6 --> n25
  n6 --> n26
  n6 --> n27
  n6 --> n28
  n8 --> n29
  n8 --> n30
  n8 --> n31
  n8 --> n32
  n8 --> n33
  n10 --> n11
  n11 --> n12
  n11 --> n16
  n14 --> n10
  n14 --> n13
  n14 --> n34
  n14 --> n14
  n14 --> n35
  n15 --> n36
  n15 --> n37
  n20 --> n38
  n25 --> n39
  n25 --> n40
  n25 --> n41
  n25 --> n42
  n25 --> n43
  n25 --> n44
  n25 --> n45
  n25 --> n46
  n25 --> n47
  n25 --> n48
  n26 --> n49
  n26 --> n50
  n26 --> n51
  n26 --> n52
  n26 --> n43
  n26 --> n44
  n26 --> n53
  n26 --> n45
  n26 --> n46
  n26 --> n48
  n27 --> n43
  n27 --> n54
  n27 --> n55
  n27 --> n56
  n27 --> n45
  n27 --> n46
  n27 --> n47
  n27 --> n48
  n28 --> n43
  n28 --> n57
  n28 --> n58
  n28 --> n44
  n28 --> n45
  n28 --> n47
  n28 --> n48
  n29 --> n33
  n29 --> n59
  n34 --> n16
  n35 --> n60
  n35 --> n61
  n35 --> n62
  n40 --> n39
  n40 --> n63
  n41 --> n39
  n41 --> n63
  n42 --> n8
  n51 --> n8
  n51 --> n50
  n52 --> n49
  n55 --> n54
  n56 --> n8
  n57 --> n8
  n59 --> n64
  n59 --> n65
  n59 --> n66
  n59 --> n67
  n66 --> n68
  n67 --> n68
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/login/page.tsx::LoginPage`

60 functions, 83 calls, 11 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/login/page.tsx"]
    n0["LoginPage<br/><small>app/login/page.tsx:6</small>"]
  end
  subgraph g1["components/auth/AuthPage.tsx"]
    n1["AuthPage<br/><small>components/auth/AuthPage.tsx:9</small>"]
  end
  subgraph g2["components/auth/AuthForm.tsx"]
    n2["AuthForm<br/><small>components/auth/AuthForm.tsx:10</small>"]
  end
  subgraph g3["components/auth/SignOutButton.tsx"]
    n3["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g4["components/layout/MartletNav.tsx"]
    n4["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g5["lib/supabase/auth.ts"]
    n5["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n59["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g6["lib/supabase/env.ts"]
    n6["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n14["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g7["lib/supabase/redirect.ts"]
    n7["safeRedirectPath<br/><small>lib/supabase/redirect.ts:4</small>"]
  end
  subgraph g8["components/auth/AuthStatus.tsx"]
    n8["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g9["components/layout/AccountMenu.tsx"]
    n9["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n17["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g10["components/layout/MartletNavLinks.tsx"]
    n10["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n20["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n21["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g11["components/layout/ThemeSwitch.tsx"]
    n11["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g12["components/notifications/NotificationBell.tsx"]
    n12["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g13["lib/board.ts"]
    n13["isModerator<br/><small>lib/board.ts:163</small>"]
    n29["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g14["lib/supabase/server.ts"]
    n15["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g15["components/achievements/useEarned.ts"]
    n16["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n30["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g16["components/layout/useMenu.ts"]
    n18["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g17["lib/useColorMode.ts"]
    n19["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n23["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n24["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n25["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n32["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n33["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n37["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n49["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g18["components/layout/MoreNavItem.tsx"]
    n22["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n34["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n50["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g19["components/meetups/PhotoPurge.tsx"]
    n26["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g20["lib/notifications.ts"]
    n27["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n28["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n42["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n43["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n57["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g21["components/achievements/earn.ts"]
    n31["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n46["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n47["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n48["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g22["lib/custom-theme.ts"]
    n35["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n36["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n51["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n52["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
  end
  subgraph g23["app/creators/actions.ts"]
    n38["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g24["app/marketplace/actions.ts"]
    n39["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g25["app/meetups/[id]/photo-actions.ts"]
    n40["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g26["components/trends/actions.ts"]
    n41["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g27["lib/achievement-catalog.ts"]
    n44["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g28["app/achievements/actions.ts"]
    n45["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g29["lib/creators.ts"]
    n53["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g30["lib/marketplace.ts"]
    n54["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
  end
  subgraph g31["lib/meetup-photos.ts"]
    n55["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
  end
  subgraph g32["lib/trends.ts"]
    n56["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g33["lib/meetups.ts"]
    n58["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  n0 --> n1
  n1 --> n2
  n1 --> n3
  n1 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n4 --> n8
  n4 --> n9
  n4 --> n10
  n4 --> n11
  n4 --> n12
  n4 --> n13
  n4 --> n5
  n4 --> n6
  n5 --> n14
  n5 --> n15
  n6 --> n14
  n8 --> n3
  n8 --> n6
  n9 --> n16
  n9 --> n17
  n9 --> n18
  n9 --> n19
  n10 --> n20
  n10 --> n21
  n10 --> n22
  n11 --> n23
  n11 --> n24
  n11 --> n19
  n11 --> n25
  n12 --> n26
  n12 --> n27
  n12 --> n28
  n12 --> n6
  n13 --> n29
  n15 --> n14
  n16 --> n30
  n19 --> n31
  n19 --> n32
  n19 --> n33
  n22 --> n34
  n22 --> n18
  n24 --> n35
  n24 --> n36
  n24 --> n32
  n24 --> n37
  n25 --> n31
  n25 --> n32
  n26 --> n38
  n26 --> n39
  n26 --> n40
  n26 --> n41
  n27 --> n42
  n27 --> n43
  n27 --> n6
  n28 --> n42
  n28 --> n43
  n28 --> n6
  n29 --> n6
  n29 --> n15
  n30 --> n44
  n31 --> n45
  n31 --> n46
  n31 --> n47
  n31 --> n48
  n31 --> n44
  n33 --> n49
  n34 --> n50
  n35 --> n51
  n35 --> n52
  n38 --> n53
  n39 --> n54
  n40 --> n55
  n41 --> n56
  n42 --> n57
  n43 --> n58
  n43 --> n59
  n43 --> n6
  n43 --> n15
  n45 --> n44
  n56 --> n6
  n56 --> n15
  t0["+1 more"]:::faint
  n45 -.- t0
  t1["+1 more"]:::faint
  n51 -.- t1
  t2["+6 more"]:::faint
  n52 -.- t2
  t3["+1 more"]:::faint
  n53 -.- t3
  t4["+1 more"]:::faint
  n54 -.- t4
  t5["+1 more"]:::faint
  n55 -.- t5
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/marketplace/[id]/page.tsx::ListingPage`

80 functions, 103 calls, 35 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/marketplace/[id]/page.tsx"]
    n0["ListingPage<br/><small>app/marketplace/[id]/page.tsx:25</small>"]
    n1["loadClock<br/><small>app/marketplace/[id]/page.tsx:20</small>"]
  end
  subgraph g1["components/board/BoardControls.tsx"]
    n2["ReportButton<br/><small>components/board/BoardControls.tsx:38</small>"]
  end
  subgraph g2["components/layout/MartletNav.tsx"]
    n3["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g3["components/map/MeetupLocationMap.tsx"]
    n4["MeetupLocationMap<br/><small>components/map/MeetupLocationMap.tsx:32</small>"]
    n23["MapLibreLocationMap<br/><small>components/map/MeetupLocationMap.tsx:36</small>"]
    n56["MapLibreLocationMap.stopOrbit<br/><small>components/map/MeetupLocationMap.tsx:112</small>"]
  end
  subgraph g4["components/marketplace/ListingCard.tsx"]
    n5["StatusBadge<br/><small>components/marketplace/ListingCard.tsx:6</small>"]
  end
  subgraph g5["components/marketplace/ListingControls.tsx"]
    n6["MessageThread<br/><small>components/marketplace/ListingControls.tsx:14</small>"]
    n7["SellerControls<br/><small>components/marketplace/ListingControls.tsx:55</small>"]
    n28["SellerControls.run<br/><small>components/marketplace/ListingControls.tsx:58</small>"]
  end
  subgraph g6["lib/locations.ts"]
    n8["getCampusLocation<br/><small>lib/locations.ts:28</small>"]
  end
  subgraph g7["lib/marketplace-catalog.ts"]
    n9["formatPrice<br/><small>lib/marketplace-catalog.ts:50</small>"]
  end
  subgraph g8["lib/marketplace.ts"]
    n10["getListing<br/><small>lib/marketplace.ts:86</small>"]
    n11["isMarketplacePreview<br/><small>lib/marketplace.ts:38</small>"]
    n29["first<br/><small>lib/marketplace.ts:33</small>"]
    n30["session<br/><small>lib/marketplace.ts:40</small>"]
    n31["toListings<br/><small>lib/marketplace.ts:49</small>"]
    n71["setListingStatus<br/><small>lib/marketplace.ts:158</small>"]
    n72["removeListing<br/><small>lib/marketplace.ts:160</small>"]
    n73["renewListing<br/><small>lib/marketplace.ts:159</small>"]
    n74["locationName<br/><small>lib/marketplace.ts:34</small>"]
    n75["photoPaths<br/><small>lib/marketplace.ts:35</small>"]
  end
  subgraph g9["app/board/actions.ts"]
    n12["blockAction<br/><small>app/board/actions.ts:98</small>"]
    n13["reportAction<br/><small>app/board/actions.ts:86</small>"]
    n33["friendly<br/><small>app/board/actions.ts:17</small>"]
  end
  subgraph g10["components/auth/AuthStatus.tsx"]
    n14["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g11["components/layout/AccountMenu.tsx"]
    n15["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n38["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g12["components/layout/MartletNavLinks.tsx"]
    n16["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n41["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n42["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g13["components/layout/ThemeSwitch.tsx"]
    n17["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g14["components/notifications/NotificationBell.tsx"]
    n18["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g15["lib/board.ts"]
    n19["isModerator<br/><small>lib/board.ts:163</small>"]
    n35["reportContent<br/><small>lib/board.ts:155</small>"]
    n50["session<br/><small>lib/board.ts:37</small>"]
    n78["rpcError<br/><small>lib/board.ts:105</small>"]
  end
  subgraph g16["lib/supabase/auth.ts"]
    n20["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n77["requireUser<br/><small>lib/supabase/auth.ts:43</small>"]
  end
  subgraph g17["lib/supabase/env.ts"]
    n21["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n51["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g18["components/map/GoogleLocationMap.tsx"]
    n22["GoogleLocationMap<br/><small>components/map/GoogleLocationMap.tsx:9</small>"]
    n53["GoogleLocationMap.stop<br/><small>components/map/GoogleLocationMap.tsx:94</small>"]
  end
  subgraph g19["components/game/drift/engine.ts"]
    n24["DriftEngine.reset<br/><small>components/game/drift/engine.ts:26</small>"]
    n67["DriftEngine.release<br/><small>components/game/drift/engine.ts:43</small>"]
  end
  subgraph g20["app/marketplace/actions.ts"]
    n25["listingStatusAction<br/><small>app/marketplace/actions.ts:75</small>"]
    n26["removeListingAction<br/><small>app/marketplace/actions.ts:90</small>"]
    n27["renewListingAction<br/><small>app/marketplace/actions.ts:83</small>"]
    n70["friendly<br/><small>app/marketplace/actions.ts:20</small>"]
  end
  subgraph g21["lib/mock-listings.ts"]
    n32["getMockListings<br/><small>lib/mock-listings.ts:15</small>"]
    n76["sample<br/><small>lib/mock-listings.ts:7</small>"]
  end
  subgraph g22["lib/blocks.ts"]
    n34["blockAuthor<br/><small>lib/blocks.ts:13</small>"]
  end
  subgraph g23["components/auth/SignOutButton.tsx"]
    n36["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g24["components/achievements/useEarned.ts"]
    n37["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n79["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g25["components/layout/useMenu.ts"]
    n39["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g26["lib/useColorMode.ts"]
    n40["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n44["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n45["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n46["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
  end
  subgraph g27["components/layout/MoreNavItem.tsx"]
    n43["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
  end
  subgraph g28["components/meetups/PhotoPurge.tsx"]
    n47["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g29["lib/notifications.ts"]
    n48["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n49["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
  end
  subgraph g30["lib/supabase/server.ts"]
    n52["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g31["components/map/ShowMeAndPlaceButton.tsx"]
    n54["ShowMeAndPlaceButton<br/><small>components/map/ShowMeAndPlaceButton.tsx:23</small>"]
  end
  subgraph g32["lib/google-maps.ts"]
    n55["loadGoogleLibrary<br/><small>lib/google-maps.ts:11</small>"]
  end
  subgraph g33["components/map/map-mode.ts"]
    n57["initialMapStyle<br/><small>components/map/map-mode.ts:14</small>"]
    n58["trackMapStyle<br/><small>components/map/map-mode.ts:17</small>"]
    n59["useMapColorMode<br/><small>components/map/map-mode.ts:23</small>"]
  end
  subgraph g34["components/map/mcgill-buildings.ts"]
    n60["showMcgillBuildings<br/><small>components/map/mcgill-buildings.ts:18</small>"]
  end
  subgraph g35["components/map/meetup-3d.ts"]
    n61["addBeacon<br/><small>components/map/meetup-3d.ts:23</small>"]
    n62["removeBeacon<br/><small>components/map/meetup-3d.ts:47</small>"]
    n63["setRotateTilt<br/><small>components/map/meetup-3d.ts:73</small>"]
    n64["startOrbit<br/><small>components/map/meetup-3d.ts:53</small>"]
  end
  subgraph g36["components/map/pixel-markers.ts"]
    n65["meetupMarker<br/><small>components/map/pixel-markers.ts:32</small>"]
    n66["placeMarker<br/><small>components/map/pixel-markers.ts:24</small>"]
  end
  subgraph g37["lib/drift.ts"]
    n68["newScore<br/><small>lib/drift.ts:76</small>"]
    n69["startingCar<br/><small>lib/drift.ts:146</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n0 --> n9
  n0 --> n10
  n0 --> n11
  n2 --> n12
  n2 --> n13
  n3 --> n14
  n3 --> n15
  n3 --> n16
  n3 --> n17
  n3 --> n18
  n3 --> n19
  n3 --> n20
  n3 --> n21
  n4 --> n22
  n4 --> n23
  n6 --> n2
  n6 -.->|?| n24
  n7 --> n25
  n7 --> n26
  n7 --> n27
  n7 --> n28
  n10 --> n29
  n10 --> n30
  n10 --> n31
  n10 --> n32
  n10 --> n21
  n11 --> n21
  n12 --> n33
  n12 --> n34
  n13 --> n33
  n13 --> n35
  n14 --> n36
  n14 --> n21
  n15 --> n37
  n15 --> n38
  n15 --> n39
  n15 --> n40
  n16 --> n41
  n16 --> n42
  n16 --> n43
  n17 --> n44
  n17 --> n45
  n17 --> n40
  n17 --> n46
  n18 --> n47
  n18 --> n48
  n18 --> n49
  n18 --> n21
  n19 --> n50
  n20 --> n51
  n20 --> n52
  n21 --> n51
  n22 --> n53
  n22 --> n54
  n22 --> n55
  n23 --> n56
  n23 --> n54
  n23 --> n57
  n23 --> n58
  n23 --> n59
  n23 --> n60
  n23 --> n61
  n23 --> n62
  n23 --> n63
  n23 --> n64
  n23 --> n65
  n23 --> n66
  n24 --> n67
  n24 --> n68
  n24 --> n69
  n25 --> n70
  n25 --> n71
  n26 --> n72
  n27 --> n70
  n27 --> n73
  n30 --> n21
  n30 --> n52
  n31 --> n29
  n31 --> n74
  n31 --> n75
  n32 --> n76
  n34 --> n77
  n34 --> n52
  n35 --> n78
  n35 --> n77
  n35 --> n52
  n37 --> n79
  n43 --> n39
  n48 --> n21
  n49 --> n21
  n50 --> n21
  n50 --> n52
  n52 --> n51
  n59 --> n44
  n77 --> n20
  t0["+3 more"]:::faint
  n40 -.- t0
  t1["+1 more"]:::faint
  n43 -.- t1
  t2["+4 more"]:::faint
  n45 -.- t2
  t3["+2 more"]:::faint
  n46 -.- t3
  t4["+4 more"]:::faint
  n47 -.- t4
  t5["+2 more"]:::faint
  n48 -.- t5
  t6["+2 more"]:::faint
  n49 -.- t6
  t7["+1 more"]:::faint
  n54 -.- t7
  t8["+2 more"]:::faint
  n57 -.- t8
  t9["+1 more"]:::faint
  n58 -.- t9
  t10["+1 more"]:::faint
  n59 -.- t10
  t11["+1 more"]:::faint
  n60 -.- t11
  t12["+2 more"]:::faint
  n61 -.- t12
  t13["+2 more"]:::faint
  n65 -.- t13
  t14["+2 more"]:::faint
  n66 -.- t14
  t15["+1 more"]:::faint
  n71 -.- t15
  t16["+1 more"]:::faint
  n72 -.- t16
  t17["+1 more"]:::faint
  n73 -.- t17
  t18["+1 more"]:::faint
  n77 -.- t18
  t19["+1 more"]:::faint
  n79 -.- t19
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/marketplace/new/page.tsx::NewListingPage`

72 functions, 109 calls, 8 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/marketplace/new/page.tsx"]
    n0["NewListingPage<br/><small>app/marketplace/new/page.tsx:12</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n1["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["components/marketplace/ListingForm.tsx"]
    n2["ListingForm<br/><small>components/marketplace/ListingForm.tsx:36</small>"]
    n12["ListingForm.addPhotos<br/><small>components/marketplace/ListingForm.tsx:44</small>"]
    n13["PhotoThumb<br/><small>components/marketplace/ListingForm.tsx:19</small>"]
  end
  subgraph g3["lib/marketplace.ts"]
    n3["isMarketplacePreview<br/><small>lib/marketplace.ts:38</small>"]
    n55["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
    n70["session<br/><small>lib/marketplace.ts:40</small>"]
  end
  subgraph g4["lib/supabase/auth.ts"]
    n4["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n60["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g5["components/auth/AuthStatus.tsx"]
    n5["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g6["components/layout/AccountMenu.tsx"]
    n6["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n18["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g7["components/layout/MartletNavLinks.tsx"]
    n7["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n21["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n22["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g8["components/layout/ThemeSwitch.tsx"]
    n8["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g9["components/notifications/NotificationBell.tsx"]
    n9["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g10["lib/board.ts"]
    n10["isModerator<br/><small>lib/board.ts:163</small>"]
    n30["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g11["lib/supabase/env.ts"]
    n11["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n14["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g12["lib/supabase/server.ts"]
    n15["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g13["components/auth/SignOutButton.tsx"]
    n16["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g14["components/achievements/useEarned.ts"]
    n17["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n31["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g15["components/layout/useMenu.ts"]
    n19["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g16["lib/useColorMode.ts"]
    n20["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n24["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n25["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n26["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n33["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n34["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n38["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n50["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g17["components/layout/MoreNavItem.tsx"]
    n23["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n35["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n51["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g18["components/meetups/PhotoPurge.tsx"]
    n27["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g19["lib/notifications.ts"]
    n28["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n29["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n43["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n44["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n58["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g20["components/achievements/earn.ts"]
    n32["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n47["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n48["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n49["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g21["lib/custom-theme.ts"]
    n36["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n37["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n52["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n53["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n63["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n64["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n65["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n66["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n67["mix<br/><small>lib/custom-theme.ts:40</small>"]
    n68["shiftLightness<br/><small>lib/custom-theme.ts:68</small>"]
  end
  subgraph g22["app/creators/actions.ts"]
    n39["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g23["app/marketplace/actions.ts"]
    n40["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g24["app/meetups/[id]/photo-actions.ts"]
    n41["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g25["components/trends/actions.ts"]
    n42["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g26["lib/achievement-catalog.ts"]
    n45["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g27["app/achievements/actions.ts"]
    n46["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g28["lib/creators.ts"]
    n54["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
    n69["session<br/><small>lib/creators.ts:49</small>"]
  end
  subgraph g29["lib/meetup-photos.ts"]
    n56["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
    n71["session<br/><small>lib/meetup-photos.ts:28</small>"]
  end
  subgraph g30["lib/trends.ts"]
    n57["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g31["lib/meetups.ts"]
    n59["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g32["lib/achievements.ts"]
    n61["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g33["lib/contrast.ts"]
    n62["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n1 --> n4
  n1 --> n11
  n2 --> n12
  n2 --> n13
  n3 --> n11
  n4 --> n14
  n4 --> n15
  n5 --> n16
  n5 --> n11
  n6 --> n17
  n6 --> n18
  n6 --> n19
  n6 --> n20
  n7 --> n21
  n7 --> n22
  n7 --> n23
  n8 --> n24
  n8 --> n25
  n8 --> n20
  n8 --> n26
  n9 --> n27
  n9 --> n28
  n9 --> n29
  n9 --> n11
  n10 --> n30
  n11 --> n14
  n15 --> n14
  n17 --> n31
  n20 --> n32
  n20 --> n33
  n20 --> n34
  n23 --> n35
  n23 --> n19
  n25 --> n36
  n25 --> n37
  n25 --> n33
  n25 --> n38
  n26 --> n32
  n26 --> n33
  n27 --> n39
  n27 --> n40
  n27 --> n41
  n27 --> n42
  n28 --> n43
  n28 --> n44
  n28 --> n11
  n29 --> n43
  n29 --> n44
  n29 --> n11
  n30 --> n11
  n30 --> n15
  n31 --> n45
  n32 --> n46
  n32 --> n47
  n32 --> n48
  n32 --> n49
  n32 --> n45
  n34 --> n50
  n35 --> n51
  n36 --> n52
  n36 --> n53
  n39 --> n54
  n40 --> n55
  n41 --> n56
  n42 --> n57
  n43 --> n58
  n44 --> n59
  n44 --> n60
  n44 --> n11
  n44 --> n15
  n46 --> n45
  n46 --> n61
  n52 --> n62
  n53 --> n63
  n53 --> n64
  n53 --> n65
  n53 --> n66
  n53 --> n67
  n53 --> n68
  n54 --> n69
  n55 --> n70
  n56 --> n71
  n57 --> n11
  n57 --> n15
  n61 --> n11
  n61 --> n15
  n63 --> n62
  n63 --> n66
  n63 --> n68
  n64 --> n67
  n65 --> n66
  n65 --> n67
  n66 --> n68
  n69 --> n11
  n69 --> n15
  n70 --> n11
  n70 --> n15
  n71 --> n11
  n71 --> n15
  t0["+2 more"]:::faint
  n61 -.- t0
  t1["+1 more"]:::faint
  n62 -.- t1
  t2["+1 more"]:::faint
  n66 -.- t2
  t3["+2 more"]:::faint
  n67 -.- t3
  t4["+2 more"]:::faint
  n68 -.- t4
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/marketplace/page.tsx::MarketplacePage`

80 functions, 112 calls, 11 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/marketplace/page.tsx"]
    n0["MarketplacePage<br/><small>app/marketplace/page.tsx:23</small>"]
    n1["chip<br/><small>app/marketplace/page.tsx:12</small>"]
    n2["href<br/><small>app/marketplace/page.tsx:16</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n3["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["components/marketplace/ListingCard.tsx"]
    n4["ListingCard<br/><small>components/marketplace/ListingCard.tsx:12</small>"]
    n15["StatusBadge<br/><small>components/marketplace/ListingCard.tsx:6</small>"]
  end
  subgraph g3["lib/marketplace.ts"]
    n5["isMarketplacePreview<br/><small>lib/marketplace.ts:38</small>"]
    n6["listListings<br/><small>lib/marketplace.ts:65</small>"]
    n19["session<br/><small>lib/marketplace.ts:40</small>"]
    n20["toListings<br/><small>lib/marketplace.ts:49</small>"]
    n39["first<br/><small>lib/marketplace.ts:33</small>"]
    n40["locationName<br/><small>lib/marketplace.ts:34</small>"]
    n41["photoPaths<br/><small>lib/marketplace.ts:35</small>"]
    n67["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
  end
  subgraph g4["components/auth/AuthStatus.tsx"]
    n7["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g5["components/layout/AccountMenu.tsx"]
    n8["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n24["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g6["components/layout/MartletNavLinks.tsx"]
    n9["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n27["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n28["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g7["components/layout/ThemeSwitch.tsx"]
    n10["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g8["components/notifications/NotificationBell.tsx"]
    n11["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g9["lib/board.ts"]
    n12["isModerator<br/><small>lib/board.ts:163</small>"]
    n36["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g10["lib/supabase/auth.ts"]
    n13["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n72["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g11["lib/supabase/env.ts"]
    n14["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n37["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g12["lib/marketplace-catalog.ts"]
    n16["formatPrice<br/><small>lib/marketplace-catalog.ts:50</small>"]
  end
  subgraph g13["lib/blocks.ts"]
    n17["blockedIds<br/><small>lib/blocks.ts:38</small>"]
    n18["inList<br/><small>lib/blocks.ts:45</small>"]
  end
  subgraph g14["lib/mock-listings.ts"]
    n21["getMockListings<br/><small>lib/mock-listings.ts:15</small>"]
    n42["sample<br/><small>lib/mock-listings.ts:7</small>"]
  end
  subgraph g15["components/auth/SignOutButton.tsx"]
    n22["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g16["components/achievements/useEarned.ts"]
    n23["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n43["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g17["components/layout/useMenu.ts"]
    n25["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g18["lib/useColorMode.ts"]
    n26["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n30["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n31["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n32["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n45["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n46["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n50["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n62["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g19["components/layout/MoreNavItem.tsx"]
    n29["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n47["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n63["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g20["components/meetups/PhotoPurge.tsx"]
    n33["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g21["lib/notifications.ts"]
    n34["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n35["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n55["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n56["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n70["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g22["lib/supabase/server.ts"]
    n38["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g23["components/achievements/earn.ts"]
    n44["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n59["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n60["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n61["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g24["lib/custom-theme.ts"]
    n48["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n49["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n64["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n65["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n75["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n76["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n77["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n78["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n79["mix<br/><small>lib/custom-theme.ts:40</small>"]
  end
  subgraph g25["app/creators/actions.ts"]
    n51["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g26["app/marketplace/actions.ts"]
    n52["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g27["app/meetups/[id]/photo-actions.ts"]
    n53["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g28["components/trends/actions.ts"]
    n54["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g29["lib/achievement-catalog.ts"]
    n57["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g30["app/achievements/actions.ts"]
    n58["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g31["lib/creators.ts"]
    n66["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g32["lib/meetup-photos.ts"]
    n68["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
  end
  subgraph g33["lib/trends.ts"]
    n69["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g34["lib/meetups.ts"]
    n71["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g35["lib/achievements.ts"]
    n73["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g36["lib/contrast.ts"]
    n74["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n3 --> n7
  n3 --> n8
  n3 --> n9
  n3 --> n10
  n3 --> n11
  n3 --> n12
  n3 --> n13
  n3 --> n14
  n4 --> n15
  n4 --> n16
  n5 --> n14
  n6 --> n17
  n6 --> n18
  n6 --> n19
  n6 --> n20
  n6 --> n21
  n6 --> n14
  n7 --> n22
  n7 --> n14
  n8 --> n23
  n8 --> n24
  n8 --> n25
  n8 --> n26
  n9 --> n27
  n9 --> n28
  n9 --> n29
  n10 --> n30
  n10 --> n31
  n10 --> n26
  n10 --> n32
  n11 --> n33
  n11 --> n34
  n11 --> n35
  n11 --> n14
  n12 --> n36
  n13 --> n37
  n13 --> n38
  n14 --> n37
  n19 --> n14
  n19 --> n38
  n20 --> n39
  n20 --> n40
  n20 --> n41
  n21 --> n42
  n23 --> n43
  n26 --> n44
  n26 --> n45
  n26 --> n46
  n29 --> n47
  n29 --> n25
  n31 --> n48
  n31 --> n49
  n31 --> n45
  n31 --> n50
  n32 --> n44
  n32 --> n45
  n33 --> n51
  n33 --> n52
  n33 --> n53
  n33 --> n54
  n34 --> n55
  n34 --> n56
  n34 --> n14
  n35 --> n55
  n35 --> n56
  n35 --> n14
  n36 --> n14
  n36 --> n38
  n38 --> n37
  n43 --> n57
  n44 --> n58
  n44 --> n59
  n44 --> n60
  n44 --> n61
  n44 --> n57
  n46 --> n62
  n47 --> n63
  n48 --> n64
  n48 --> n65
  n51 --> n66
  n52 --> n67
  n53 --> n68
  n54 --> n69
  n55 --> n70
  n56 --> n71
  n56 --> n72
  n56 --> n14
  n56 --> n38
  n58 --> n57
  n58 --> n73
  n64 --> n74
  n65 --> n75
  n65 --> n76
  n65 --> n77
  n65 --> n78
  n65 --> n79
  n67 --> n19
  n69 --> n14
  n69 --> n38
  n73 --> n14
  n73 --> n38
  n75 --> n74
  n75 --> n78
  n76 --> n79
  n77 --> n78
  n77 --> n79
  t0["+1 more"]:::faint
  n65 -.- t0
  t1["+1 more"]:::faint
  n66 -.- t1
  t2["+1 more"]:::faint
  n68 -.- t2
  t3["+2 more"]:::faint
  n73 -.- t3
  t4["+1 more"]:::faint
  n74 -.- t4
  t5["+1 more"]:::faint
  n75 -.- t5
  t6["+2 more"]:::faint
  n78 -.- t6
  t7["+2 more"]:::faint
  n79 -.- t7
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/markets/[id]/page.tsx::MarketPage`

80 functions, 103 calls, 15 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/markets/[id]/page.tsx"]
    n0["MarketPage<br/><small>app/markets/[id]/page.tsx:26</small>"]
    n1["load<br/><small>app/markets/[id]/page.tsx:15</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n2["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["components/markets/ProbabilityChart.tsx"]
    n3["ProbabilityChart<br/><small>components/markets/ProbabilityChart.tsx:20</small>"]
    n18["ProbabilityChart.pick<br/><small>components/markets/ProbabilityChart.tsx:47</small>"]
    n19["ProbabilityChart.x<br/><small>components/markets/ProbabilityChart.tsx:38</small>"]
    n20["ProbabilityChart.y<br/><small>components/markets/ProbabilityChart.tsx:39</small>"]
    n21["pct<br/><small>components/markets/ProbabilityChart.tsx:10</small>"]
    n22["when<br/><small>components/markets/ProbabilityChart.tsx:11</small>"]
  end
  subgraph g3["components/markets/ResolveForm.tsx"]
    n4["ResolveForm<br/><small>components/markets/ResolveForm.tsx:7</small>"]
  end
  subgraph g4["components/markets/TradeForm.tsx"]
    n5["TradeForm<br/><small>components/markets/TradeForm.tsx:17</small>"]
    n23["TradeForm.seg<br/><small>components/markets/TradeForm.tsx:41</small>"]
    n24["all<br/><small>components/markets/TradeForm.tsx:11</small>"]
    n25["fmt<br/><small>components/markets/TradeForm.tsx:9</small>"]
    n26["pct<br/><small>components/markets/TradeForm.tsx:7</small>"]
  end
  subgraph g5["components/markets/format.ts"]
    n6["closesLabel<br/><small>components/markets/format.ts:4</small>"]
    n7["formatShares<br/><small>components/markets/format.ts:18</small>"]
    n8["formatWhen<br/><small>components/markets/format.ts:13</small>"]
  end
  subgraph g6["lib/markets.ts"]
    n9["getMarket<br/><small>lib/markets.ts:93</small>"]
    n31["isPreview<br/><small>lib/markets.ts:45</small>"]
    n32["parseHistory<br/><small>lib/markets.ts:85</small>"]
    n33["session<br/><small>lib/markets.ts:31</small>"]
    n34["toMarket<br/><small>lib/markets.ts:39</small>"]
  end
  subgraph g7["components/auth/AuthStatus.tsx"]
    n10["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g8["components/layout/AccountMenu.tsx"]
    n11["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n38["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g9["components/layout/MartletNavLinks.tsx"]
    n12["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n41["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n42["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g10["components/layout/ThemeSwitch.tsx"]
    n13["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g11["components/notifications/NotificationBell.tsx"]
    n14["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g12["lib/board.ts"]
    n15["isModerator<br/><small>lib/board.ts:163</small>"]
    n50["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g13["lib/supabase/auth.ts"]
    n16["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g14["lib/supabase/env.ts"]
    n17["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n51["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g15["lib/market-math.ts"]
    n27["applyTrade<br/><small>lib/market-math.ts:40</small>"]
    n28["pointsForShares<br/><small>lib/market-math.ts:34</small>"]
    n29["probability<br/><small>lib/market-math.ts:18</small>"]
    n30["sharesForPoints<br/><small>lib/market-math.ts:23</small>"]
    n53["cost<br/><small>lib/market-math.ts:12</small>"]
  end
  subgraph g16["lib/mock-markets.ts"]
    n35["mockHistory<br/><small>lib/mock-markets.ts:23</small>"]
    n54["mockHistory.rand<br/><small>lib/mock-markets.ts:27</small>"]
  end
  subgraph g17["components/auth/SignOutButton.tsx"]
    n36["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g18["components/achievements/useEarned.ts"]
    n37["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n55["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g19["components/layout/useMenu.ts"]
    n39["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g20["lib/useColorMode.ts"]
    n40["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n44["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n45["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n46["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n57["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n58["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n62["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n74["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g21["components/layout/MoreNavItem.tsx"]
    n43["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n59["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n75["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g22["components/meetups/PhotoPurge.tsx"]
    n47["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g23["lib/notifications.ts"]
    n48["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n49["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n67["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n68["notificationClient<br/><small>lib/notifications.ts:31</small>"]
  end
  subgraph g24["lib/supabase/server.ts"]
    n52["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g25["components/achievements/earn.ts"]
    n56["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n71["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n72["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n73["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g26["lib/custom-theme.ts"]
    n60["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n61["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n76["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n77["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
  end
  subgraph g27["app/creators/actions.ts"]
    n63["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g28["app/marketplace/actions.ts"]
    n64["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g29["app/meetups/[id]/photo-actions.ts"]
    n65["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g30["components/trends/actions.ts"]
    n66["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g31["lib/achievement-catalog.ts"]
    n69["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g32["app/achievements/actions.ts"]
    n70["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g33["lib/creators.ts"]
    n78["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g34["lib/marketplace.ts"]
    n79["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n1 --> n9
  n2 --> n10
  n2 --> n11
  n2 --> n12
  n2 --> n13
  n2 --> n14
  n2 --> n15
  n2 --> n16
  n2 --> n17
  n3 --> n18
  n3 --> n19
  n3 --> n20
  n3 --> n21
  n3 --> n22
  n5 --> n23
  n5 --> n24
  n5 --> n25
  n5 --> n26
  n5 --> n27
  n5 --> n28
  n5 --> n29
  n5 --> n30
  n9 --> n31
  n9 --> n32
  n9 --> n33
  n9 --> n34
  n9 --> n35
  n10 --> n36
  n10 --> n17
  n11 --> n37
  n11 --> n38
  n11 --> n39
  n11 --> n40
  n12 --> n41
  n12 --> n42
  n12 --> n43
  n13 --> n44
  n13 --> n45
  n13 --> n40
  n13 --> n46
  n14 --> n47
  n14 --> n48
  n14 --> n49
  n14 --> n17
  n15 --> n50
  n16 --> n51
  n16 --> n52
  n17 --> n51
  n28 --> n53
  n30 --> n53
  n31 --> n17
  n33 --> n17
  n33 --> n52
  n34 --> n29
  n35 --> n54
  n37 --> n55
  n40 --> n56
  n40 --> n57
  n40 --> n58
  n43 --> n59
  n43 --> n39
  n45 --> n60
  n45 --> n61
  n45 --> n57
  n45 --> n62
  n46 --> n56
  n46 --> n57
  n47 --> n63
  n47 --> n64
  n47 --> n65
  n47 --> n66
  n48 --> n67
  n48 --> n68
  n48 --> n17
  n49 --> n67
  n49 --> n68
  n49 --> n17
  n50 --> n17
  n50 --> n52
  n52 --> n51
  n55 --> n69
  n56 --> n70
  n56 --> n71
  n56 --> n72
  n56 --> n73
  n56 --> n69
  n58 --> n74
  n59 --> n75
  n60 --> n76
  n60 --> n77
  n63 --> n78
  n64 --> n79
  n68 --> n17
  n68 --> n52
  n70 --> n69
  t0["+1 more"]:::faint
  n65 -.- t0
  t1["+1 more"]:::faint
  n66 -.- t1
  t2["+1 more"]:::faint
  n67 -.- t2
  t3["+2 more"]:::faint
  n68 -.- t3
  t4["+1 more"]:::faint
  n70 -.- t4
  t5["+1 more"]:::faint
  n76 -.- t5
  t6["+6 more"]:::faint
  n77 -.- t6
  t7["+1 more"]:::faint
  n78 -.- t7
  t8["+1 more"]:::faint
  n79 -.- t8
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/markets/new/page.tsx::NewMarketPage`

71 functions, 106 calls, 8 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/markets/new/page.tsx"]
    n0["NewMarketPage<br/><small>app/markets/new/page.tsx:9</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n1["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["components/markets/ProposeForm.tsx"]
    n2["ProposeForm<br/><small>components/markets/ProposeForm.tsx:10</small>"]
  end
  subgraph g3["components/auth/AuthStatus.tsx"]
    n3["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g4["components/layout/AccountMenu.tsx"]
    n4["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n14["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g5["components/layout/MartletNavLinks.tsx"]
    n5["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n17["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n18["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g6["components/layout/ThemeSwitch.tsx"]
    n6["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g7["components/notifications/NotificationBell.tsx"]
    n7["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g8["lib/board.ts"]
    n8["isModerator<br/><small>lib/board.ts:163</small>"]
    n26["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g9["lib/supabase/auth.ts"]
    n9["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n59["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g10["lib/supabase/env.ts"]
    n10["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n27["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g11["lib/local-date-time.ts"]
    n11["localTimeToUtc<br/><small>lib/local-date-time.ts:9</small>"]
    n29["formatLocalMinute<br/><small>lib/local-date-time.ts:3</small>"]
  end
  subgraph g12["components/auth/SignOutButton.tsx"]
    n12["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g13["components/achievements/useEarned.ts"]
    n13["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n30["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g14["components/layout/useMenu.ts"]
    n15["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g15["lib/useColorMode.ts"]
    n16["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n20["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n21["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n22["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n32["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n33["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n37["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n49["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g16["components/layout/MoreNavItem.tsx"]
    n19["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n34["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n50["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g17["components/meetups/PhotoPurge.tsx"]
    n23["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g18["lib/notifications.ts"]
    n24["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n25["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n42["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n43["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n57["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g19["lib/supabase/server.ts"]
    n28["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g20["components/achievements/earn.ts"]
    n31["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n46["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n47["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n48["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g21["lib/custom-theme.ts"]
    n35["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n36["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n51["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n52["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n62["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n63["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n64["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n65["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n66["mix<br/><small>lib/custom-theme.ts:40</small>"]
    n67["shiftLightness<br/><small>lib/custom-theme.ts:68</small>"]
  end
  subgraph g22["app/creators/actions.ts"]
    n38["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g23["app/marketplace/actions.ts"]
    n39["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g24["app/meetups/[id]/photo-actions.ts"]
    n40["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g25["components/trends/actions.ts"]
    n41["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g26["lib/achievement-catalog.ts"]
    n44["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g27["app/achievements/actions.ts"]
    n45["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g28["lib/creators.ts"]
    n53["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
    n68["session<br/><small>lib/creators.ts:49</small>"]
  end
  subgraph g29["lib/marketplace.ts"]
    n54["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
    n69["session<br/><small>lib/marketplace.ts:40</small>"]
  end
  subgraph g30["lib/meetup-photos.ts"]
    n55["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
    n70["session<br/><small>lib/meetup-photos.ts:28</small>"]
  end
  subgraph g31["lib/trends.ts"]
    n56["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g32["lib/meetups.ts"]
    n58["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g33["lib/achievements.ts"]
    n60["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g34["lib/contrast.ts"]
    n61["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n1 --> n3
  n1 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n2 --> n11
  n3 --> n12
  n3 --> n10
  n4 --> n13
  n4 --> n14
  n4 --> n15
  n4 --> n16
  n5 --> n17
  n5 --> n18
  n5 --> n19
  n6 --> n20
  n6 --> n21
  n6 --> n16
  n6 --> n22
  n7 --> n23
  n7 --> n24
  n7 --> n25
  n7 --> n10
  n8 --> n26
  n9 --> n27
  n9 --> n28
  n10 --> n27
  n11 --> n29
  n13 --> n30
  n16 --> n31
  n16 --> n32
  n16 --> n33
  n19 --> n34
  n19 --> n15
  n21 --> n35
  n21 --> n36
  n21 --> n32
  n21 --> n37
  n22 --> n31
  n22 --> n32
  n23 --> n38
  n23 --> n39
  n23 --> n40
  n23 --> n41
  n24 --> n42
  n24 --> n43
  n24 --> n10
  n25 --> n42
  n25 --> n43
  n25 --> n10
  n26 --> n10
  n26 --> n28
  n28 --> n27
  n30 --> n44
  n31 --> n45
  n31 --> n46
  n31 --> n47
  n31 --> n48
  n31 --> n44
  n33 --> n49
  n34 --> n50
  n35 --> n51
  n35 --> n52
  n38 --> n53
  n39 --> n54
  n40 --> n55
  n41 --> n56
  n42 --> n57
  n43 --> n58
  n43 --> n59
  n43 --> n10
  n43 --> n28
  n45 --> n44
  n45 --> n60
  n51 --> n61
  n52 --> n62
  n52 --> n63
  n52 --> n64
  n52 --> n65
  n52 --> n66
  n52 --> n67
  n53 --> n68
  n54 --> n69
  n55 --> n70
  n56 --> n10
  n56 --> n28
  n60 --> n10
  n60 --> n28
  n62 --> n61
  n62 --> n65
  n62 --> n67
  n63 --> n66
  n64 --> n65
  n64 --> n66
  n65 --> n67
  n68 --> n10
  n68 --> n28
  n69 --> n10
  n69 --> n28
  n70 --> n10
  n70 --> n28
  t0["+2 more"]:::faint
  n60 -.- t0
  t1["+1 more"]:::faint
  n61 -.- t1
  t2["+1 more"]:::faint
  n65 -.- t2
  t3["+2 more"]:::faint
  n66 -.- t3
  t4["+2 more"]:::faint
  n67 -.- t4
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/markets/page.tsx::MarketsPage`

80 functions, 124 calls, 9 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/markets/page.tsx"]
    n0["MarketsPage<br/><small>app/markets/page.tsx:55</small>"]
    n1["MarketCard<br/><small>app/markets/page.tsx:13</small>"]
    n2["chip<br/><small>app/markets/page.tsx:11</small>"]
    n3["loadNow<br/><small>app/markets/page.tsx:51</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n4["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["lib/markets.ts"]
    n5["getBalance<br/><small>lib/markets.ts:70</small>"]
    n6["getMarketLeaderboard<br/><small>lib/markets.ts:127</small>"]
    n7["isMarketModerator<br/><small>lib/markets.ts:78</small>"]
    n8["isPreview<br/><small>lib/markets.ts:45</small>"]
    n9["listMarkets<br/><small>lib/markets.ts:48</small>"]
    n10["listMyProposals<br/><small>lib/markets.ts:62</small>"]
    n20["session<br/><small>lib/markets.ts:31</small>"]
    n21["toMarket<br/><small>lib/markets.ts:39</small>"]
  end
  subgraph g3["components/markets/format.ts"]
    n11["closesLabel<br/><small>components/markets/format.ts:4</small>"]
  end
  subgraph g4["components/auth/AuthStatus.tsx"]
    n12["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g5["components/layout/AccountMenu.tsx"]
    n13["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n24["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g6["components/layout/MartletNavLinks.tsx"]
    n14["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n27["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n28["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g7["components/layout/ThemeSwitch.tsx"]
    n15["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g8["components/notifications/NotificationBell.tsx"]
    n16["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g9["lib/board.ts"]
    n17["isModerator<br/><small>lib/board.ts:163</small>"]
    n36["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g10["lib/supabase/auth.ts"]
    n18["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n69["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g11["lib/supabase/env.ts"]
    n19["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n37["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g12["components/auth/SignOutButton.tsx"]
    n22["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g13["components/achievements/useEarned.ts"]
    n23["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n40["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g14["components/layout/useMenu.ts"]
    n25["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g15["lib/useColorMode.ts"]
    n26["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n30["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n31["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n32["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n42["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n43["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n47["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n59["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g16["components/layout/MoreNavItem.tsx"]
    n29["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n44["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n60["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g17["components/meetups/PhotoPurge.tsx"]
    n33["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g18["lib/notifications.ts"]
    n34["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n35["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n52["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n53["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n67["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g19["lib/supabase/server.ts"]
    n38["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g20["lib/market-math.ts"]
    n39["probability<br/><small>lib/market-math.ts:18</small>"]
  end
  subgraph g21["components/achievements/earn.ts"]
    n41["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n56["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n57["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n58["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g22["lib/custom-theme.ts"]
    n45["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n46["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n61["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n62["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n72["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n73["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n74["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n75["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n76["mix<br/><small>lib/custom-theme.ts:40</small>"]
    n77["shiftLightness<br/><small>lib/custom-theme.ts:68</small>"]
  end
  subgraph g23["app/creators/actions.ts"]
    n48["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g24["app/marketplace/actions.ts"]
    n49["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g25["app/meetups/[id]/photo-actions.ts"]
    n50["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g26["components/trends/actions.ts"]
    n51["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g27["lib/achievement-catalog.ts"]
    n54["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g28["app/achievements/actions.ts"]
    n55["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g29["lib/creators.ts"]
    n63["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
    n78["session<br/><small>lib/creators.ts:49</small>"]
  end
  subgraph g30["lib/marketplace.ts"]
    n64["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
    n79["session<br/><small>lib/marketplace.ts:40</small>"]
  end
  subgraph g31["lib/meetup-photos.ts"]
    n65["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
  end
  subgraph g32["lib/trends.ts"]
    n66["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g33["lib/meetups.ts"]
    n68["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g34["lib/achievements.ts"]
    n70["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g35["lib/contrast.ts"]
    n71["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n0 --> n9
  n0 --> n10
  n1 --> n11
  n4 --> n12
  n4 --> n13
  n4 --> n14
  n4 --> n15
  n4 --> n16
  n4 --> n17
  n4 --> n18
  n4 --> n19
  n5 --> n8
  n5 --> n20
  n6 --> n8
  n6 --> n20
  n7 --> n20
  n8 --> n19
  n9 --> n8
  n9 --> n20
  n9 --> n21
  n10 --> n20
  n10 --> n21
  n12 --> n22
  n12 --> n19
  n13 --> n23
  n13 --> n24
  n13 --> n25
  n13 --> n26
  n14 --> n27
  n14 --> n28
  n14 --> n29
  n15 --> n30
  n15 --> n31
  n15 --> n26
  n15 --> n32
  n16 --> n33
  n16 --> n34
  n16 --> n35
  n16 --> n19
  n17 --> n36
  n18 --> n37
  n18 --> n38
  n19 --> n37
  n20 --> n19
  n20 --> n38
  n21 --> n39
  n23 --> n40
  n26 --> n41
  n26 --> n42
  n26 --> n43
  n29 --> n44
  n29 --> n25
  n31 --> n45
  n31 --> n46
  n31 --> n42
  n31 --> n47
  n32 --> n41
  n32 --> n42
  n33 --> n48
  n33 --> n49
  n33 --> n50
  n33 --> n51
  n34 --> n52
  n34 --> n53
  n34 --> n19
  n35 --> n52
  n35 --> n53
  n35 --> n19
  n36 --> n19
  n36 --> n38
  n38 --> n37
  n40 --> n54
  n41 --> n55
  n41 --> n56
  n41 --> n57
  n41 --> n58
  n41 --> n54
  n43 --> n59
  n44 --> n60
  n45 --> n61
  n45 --> n62
  n48 --> n63
  n49 --> n64
  n50 --> n65
  n51 --> n66
  n52 --> n67
  n53 --> n68
  n53 --> n69
  n53 --> n19
  n53 --> n38
  n55 --> n54
  n55 --> n70
  n61 --> n71
  n62 --> n72
  n62 --> n73
  n62 --> n74
  n62 --> n75
  n62 --> n76
  n62 --> n77
  n63 --> n78
  n64 --> n79
  n66 --> n19
  n66 --> n38
  n70 --> n19
  n70 --> n38
  n72 --> n71
  n72 --> n75
  n72 --> n77
  n73 --> n76
  n74 --> n75
  n74 --> n76
  n75 --> n77
  n78 --> n19
  n78 --> n38
  n79 --> n19
  n79 --> n38
  t0["+1 more"]:::faint
  n65 -.- t0
  t1["+2 more"]:::faint
  n70 -.- t1
  t2["+1 more"]:::faint
  n71 -.- t2
  t3["+1 more"]:::faint
  n75 -.- t3
  t4["+2 more"]:::faint
  n76 -.- t4
  t5["+2 more"]:::faint
  n77 -.- t5
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/markets/review/page.tsx::ReviewMarketsPage`

74 functions, 112 calls, 8 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/markets/review/page.tsx"]
    n0["ReviewMarketsPage<br/><small>app/markets/review/page.tsx:13</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n1["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["components/markets/format.ts"]
    n2["formatWhen<br/><small>components/markets/format.ts:13</small>"]
  end
  subgraph g3["lib/markets.ts"]
    n3["isMarketModerator<br/><small>lib/markets.ts:78</small>"]
    n4["listPendingMarkets<br/><small>lib/markets.ts:118</small>"]
    n13["session<br/><small>lib/markets.ts:31</small>"]
    n14["toMarket<br/><small>lib/markets.ts:39</small>"]
  end
  subgraph g4["components/auth/AuthStatus.tsx"]
    n5["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g5["components/layout/AccountMenu.tsx"]
    n6["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n17["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g6["components/layout/MartletNavLinks.tsx"]
    n7["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n20["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n21["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g7["components/layout/ThemeSwitch.tsx"]
    n8["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g8["components/notifications/NotificationBell.tsx"]
    n9["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g9["lib/board.ts"]
    n10["isModerator<br/><small>lib/board.ts:163</small>"]
    n29["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g10["lib/supabase/auth.ts"]
    n11["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n62["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g11["lib/supabase/env.ts"]
    n12["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n30["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g12["components/auth/SignOutButton.tsx"]
    n15["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g13["components/achievements/useEarned.ts"]
    n16["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n33["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g14["components/layout/useMenu.ts"]
    n18["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g15["lib/useColorMode.ts"]
    n19["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n23["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n24["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n25["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n35["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n36["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n40["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n52["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g16["components/layout/MoreNavItem.tsx"]
    n22["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n37["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n53["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g17["components/meetups/PhotoPurge.tsx"]
    n26["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g18["lib/notifications.ts"]
    n27["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n28["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n45["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n46["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n60["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g19["lib/supabase/server.ts"]
    n31["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g20["lib/market-math.ts"]
    n32["probability<br/><small>lib/market-math.ts:18</small>"]
  end
  subgraph g21["components/achievements/earn.ts"]
    n34["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n49["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n50["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n51["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g22["lib/custom-theme.ts"]
    n38["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n39["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n54["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n55["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n65["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n66["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n67["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n68["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n69["mix<br/><small>lib/custom-theme.ts:40</small>"]
    n70["shiftLightness<br/><small>lib/custom-theme.ts:68</small>"]
  end
  subgraph g23["app/creators/actions.ts"]
    n41["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g24["app/marketplace/actions.ts"]
    n42["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g25["app/meetups/[id]/photo-actions.ts"]
    n43["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g26["components/trends/actions.ts"]
    n44["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g27["lib/achievement-catalog.ts"]
    n47["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g28["app/achievements/actions.ts"]
    n48["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g29["lib/creators.ts"]
    n56["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
    n71["session<br/><small>lib/creators.ts:49</small>"]
  end
  subgraph g30["lib/marketplace.ts"]
    n57["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
    n72["session<br/><small>lib/marketplace.ts:40</small>"]
  end
  subgraph g31["lib/meetup-photos.ts"]
    n58["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
    n73["session<br/><small>lib/meetup-photos.ts:28</small>"]
  end
  subgraph g32["lib/trends.ts"]
    n59["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g33["lib/meetups.ts"]
    n61["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g34["lib/achievements.ts"]
    n63["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g35["lib/contrast.ts"]
    n64["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n1 --> n11
  n1 --> n12
  n3 --> n13
  n4 --> n13
  n4 --> n14
  n5 --> n15
  n5 --> n12
  n6 --> n16
  n6 --> n17
  n6 --> n18
  n6 --> n19
  n7 --> n20
  n7 --> n21
  n7 --> n22
  n8 --> n23
  n8 --> n24
  n8 --> n19
  n8 --> n25
  n9 --> n26
  n9 --> n27
  n9 --> n28
  n9 --> n12
  n10 --> n29
  n11 --> n30
  n11 --> n31
  n12 --> n30
  n13 --> n12
  n13 --> n31
  n14 --> n32
  n16 --> n33
  n19 --> n34
  n19 --> n35
  n19 --> n36
  n22 --> n37
  n22 --> n18
  n24 --> n38
  n24 --> n39
  n24 --> n35
  n24 --> n40
  n25 --> n34
  n25 --> n35
  n26 --> n41
  n26 --> n42
  n26 --> n43
  n26 --> n44
  n27 --> n45
  n27 --> n46
  n27 --> n12
  n28 --> n45
  n28 --> n46
  n28 --> n12
  n29 --> n12
  n29 --> n31
  n31 --> n30
  n33 --> n47
  n34 --> n48
  n34 --> n49
  n34 --> n50
  n34 --> n51
  n34 --> n47
  n36 --> n52
  n37 --> n53
  n38 --> n54
  n38 --> n55
  n41 --> n56
  n42 --> n57
  n43 --> n58
  n44 --> n59
  n45 --> n60
  n46 --> n61
  n46 --> n62
  n46 --> n12
  n46 --> n31
  n48 --> n47
  n48 --> n63
  n54 --> n64
  n55 --> n65
  n55 --> n66
  n55 --> n67
  n55 --> n68
  n55 --> n69
  n55 --> n70
  n56 --> n71
  n57 --> n72
  n58 --> n73
  n59 --> n12
  n59 --> n31
  n63 --> n12
  n63 --> n31
  n65 --> n64
  n65 --> n68
  n65 --> n70
  n66 --> n69
  n67 --> n68
  n67 --> n69
  n68 --> n70
  n71 --> n12
  n71 --> n31
  n72 --> n12
  n72 --> n31
  n73 --> n12
  n73 --> n31
  t0["+2 more"]:::faint
  n63 -.- t0
  t1["+1 more"]:::faint
  n64 -.- t1
  t2["+1 more"]:::faint
  n68 -.- t2
  t3["+2 more"]:::faint
  n69 -.- t3
  t4["+2 more"]:::faint
  n70 -.- t4
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/meetups/[id]/edit/page.tsx::EditMeetupPage`

80 functions, 113 calls, 42 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/meetups/[id]/edit/page.tsx"]
    n0["EditMeetupPage<br/><small>app/meetups/[id]/edit/page.tsx:38</small>"]
    n1["findCourse<br/><small>app/meetups/[id]/edit/page.tsx:27</small>"]
    n2["isEditable<br/><small>app/meetups/[id]/edit/page.tsx:34</small>"]
    n3["locationChoice<br/><small>app/meetups/[id]/edit/page.tsx:19</small>"]
  end
  subgraph g1["components/forms/MeetupForm.tsx"]
    n4["MeetupForm<br/><small>components/forms/MeetupForm.tsx:45</small>"]
    n17["FieldError<br/><small>components/forms/MeetupForm.tsx:27</small>"]
    n18["MeetupForm.fieldErrorProps<br/><small>components/forms/MeetupForm.tsx:90</small>"]
  end
  subgraph g2["components/forms/meetup-viewer.ts"]
    n5["getMeetupViewer<br/><small>components/forms/meetup-viewer.ts:5</small>"]
  end
  subgraph g3["components/layout/MartletNav.tsx"]
    n6["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g4["lib/courses.ts"]
    n7["listMyCourses<br/><small>lib/courses.ts:44</small>"]
    n10["searchCourses<br/><small>lib/courses.ts:24</small>"]
  end
  subgraph g5["lib/meetups.ts"]
    n8["getMeetup<br/><small>lib/meetups.ts:171</small>"]
    n36["currentUserId<br/><small>lib/meetups.ts:72</small>"]
    n37["guestMeetups<br/><small>lib/meetups.ts:115</small>"]
    n38["toSummary<br/><small>lib/meetups.ts:98</small>"]
    n39["userReactions<br/><small>lib/meetups.ts:78</small>"]
    n71["firstCount<br/><small>lib/meetups.ts:63</small>"]
    n72["hostName<br/><small>lib/meetups.ts:67</small>"]
  end
  subgraph g6["lib/places.ts"]
    n9["listPlaces<br/><small>lib/places.ts:42</small>"]
    n42["client<br/><small>lib/places.ts:35</small>"]
  end
  subgraph g7["lib/locations.ts"]
    n11["findCampusLocationForMeetup<br/><small>lib/locations.ts:36</small>"]
    n22["getCampusLocation<br/><small>lib/locations.ts:28</small>"]
  end
  subgraph g8["components/courses/MeetupCoursePicker.tsx"]
    n12["MeetupCoursePicker<br/><small>components/courses/MeetupCoursePicker.tsx:12</small>"]
  end
  subgraph g9["components/forms/GooglePlaceSearch.tsx"]
    n13["GooglePlaceSearch<br/><small>components/forms/GooglePlaceSearch.tsx:9</small>"]
  end
  subgraph g10["components/forms/LocationPickerMap.tsx"]
    n14["LocationPickerMap<br/><small>components/forms/LocationPickerMap.tsx:30</small>"]
    n48["LocationPickerMap.add<br/><small>components/forms/LocationPickerMap.tsx:42</small>"]
    n49["highlight<br/><small>components/forms/LocationPickerMap.tsx:14</small>"]
  end
  subgraph g11["components/forms/LocationPreview.tsx"]
    n15["LocationPreview<br/><small>components/forms/LocationPreview.tsx:56</small>"]
    n53["LocationPhoto<br/><small>components/forms/LocationPreview.tsx:11</small>"]
  end
  subgraph g12["components/forms/MeetupCategoryPicker.tsx"]
    n16["MeetupCategoryPicker<br/><small>components/forms/MeetupCategoryPicker.tsx:18</small>"]
  end
  subgraph g13["components/forms/useFutureLocalTime.ts"]
    n19["useFutureLocalTime<br/><small>components/forms/useFutureLocalTime.ts:6</small>"]
  end
  subgraph g14["components/map/MeetupLocationMap.tsx"]
    n20["MeetupLocationMap<br/><small>components/map/MeetupLocationMap.tsx:32</small>"]
    n54["MapLibreLocationMap<br/><small>components/map/MeetupLocationMap.tsx:36</small>"]
  end
  subgraph g15["lib/local-date-time.ts"]
    n21["formatLocalMinute<br/><small>lib/local-date-time.ts:3</small>"]
  end
  subgraph g16["lib/meetup-form.ts"]
    n23["placeIdOf<br/><small>lib/meetup-form.ts:13</small>"]
  end
  subgraph g17["lib/meetup-window.ts"]
    n24["formatDuration<br/><small>lib/meetup-window.ts:25</small>"]
  end
  subgraph g18["lib/supabase/env.ts"]
    n25["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
    n34["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
  end
  subgraph g19["lib/supabase/server.ts"]
    n26["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g20["components/auth/AuthStatus.tsx"]
    n27["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g21["components/layout/AccountMenu.tsx"]
    n28["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n57["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g22["components/layout/MartletNavLinks.tsx"]
    n29["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n60["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n61["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g23["components/layout/ThemeSwitch.tsx"]
    n30["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g24["components/notifications/NotificationBell.tsx"]
    n31["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g25["lib/board.ts"]
    n32["isModerator<br/><small>lib/board.ts:163</small>"]
    n69["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g26["lib/supabase/auth.ts"]
    n33["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n35["requireUser<br/><small>lib/supabase/auth.ts:43</small>"]
    n70["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g27["lib/mock-meetups.ts"]
    n40["getMockMeetups<br/><small>lib/mock-meetups.ts:38</small>"]
    n73["sample<br/><small>lib/mock-meetups.ts:8</small>"]
  end
  subgraph g28["lib/place-kinds.ts"]
    n41["isPlaceKind<br/><small>lib/place-kinds.ts:14</small>"]
  end
  subgraph g29["lib/course-codes.ts"]
    n43["normalizeCourseQuery<br/><small>lib/course-codes.ts:19</small>"]
  end
  subgraph g30["components/courses/CourseSearch.tsx"]
    n44["CourseSearch<br/><small>components/courses/CourseSearch.tsx:17</small>"]
    n75["CourseSearch.changeQuery<br/><small>components/courses/CourseSearch.tsx:41</small>"]
    n76["CourseSearch.pick<br/><small>components/courses/CourseSearch.tsx:51</small>"]
  end
  subgraph g31["components/map/GoogleLocationMap.tsx"]
    n45["GoogleLocationMap<br/><small>components/map/GoogleLocationMap.tsx:9</small>"]
    n77["GoogleLocationMap.stop<br/><small>components/map/GoogleLocationMap.tsx:94</small>"]
  end
  subgraph g32["lib/google-maps.ts"]
    n46["loadGoogleLibrary<br/><small>lib/google-maps.ts:11</small>"]
  end
  subgraph g33["components/achievements/earn.ts"]
    n47["earn<br/><small>components/achievements/earn.ts:45</small>"]
  end
  subgraph g34["components/map/map-config.ts"]
    n50["createCampusMap<br/><small>components/map/map-config.ts:23</small>"]
  end
  subgraph g35["components/map/pixel-markers.ts"]
    n51["campusMarker<br/><small>components/map/pixel-markers.ts:28</small>"]
    n52["placeMarker<br/><small>components/map/pixel-markers.ts:24</small>"]
  end
  subgraph g36["components/auth/SignOutButton.tsx"]
    n55["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g37["components/achievements/useEarned.ts"]
    n56["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
  end
  subgraph g38["components/layout/useMenu.ts"]
    n58["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g39["lib/useColorMode.ts"]
    n59["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n63["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n64["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n65["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
  end
  subgraph g40["components/layout/MoreNavItem.tsx"]
    n62["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
  end
  subgraph g41["components/meetups/PhotoPurge.tsx"]
    n66["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g42["lib/notifications.ts"]
    n67["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n68["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
  end
  subgraph g43["app/profile/course-actions.ts"]
    n74["findCourses<br/><small>app/profile/course-actions.ts:10</small>"]
  end
  subgraph g44["components/map/ShowMeAndPlaceButton.tsx"]
    n78["ShowMeAndPlaceButton<br/><small>components/map/ShowMeAndPlaceButton.tsx:23</small>"]
  end
  subgraph g45["app/achievements/actions.ts"]
    n79["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n0 --> n9
  n1 --> n10
  n3 --> n11
  n4 --> n12
  n4 --> n13
  n4 --> n14
  n4 --> n15
  n4 --> n16
  n4 --> n17
  n4 --> n18
  n4 --> n19
  n4 --> n20
  n4 --> n21
  n4 --> n22
  n4 --> n23
  n4 --> n24
  n5 --> n25
  n5 --> n26
  n6 --> n27
  n6 --> n28
  n6 --> n29
  n6 --> n30
  n6 --> n31
  n6 --> n32
  n6 --> n33
  n6 --> n34
  n7 --> n35
  n7 --> n34
  n7 --> n26
  n8 --> n36
  n8 --> n37
  n8 --> n38
  n8 --> n39
  n8 --> n40
  n8 --> n34
  n8 --> n26
  n9 --> n41
  n9 --> n42
  n9 --> n34
  n10 --> n43
  n10 --> n35
  n10 --> n34
  n10 --> n26
  n12 --> n44
  n13 --> n45
  n13 --> n46
  n14 --> n47
  n14 --> n48
  n14 --> n49
  n14 --> n50
  n14 --> n51
  n14 --> n52
  n15 --> n53
  n15 --> n20
  n20 --> n45
  n20 --> n54
  n26 --> n25
  n27 --> n55
  n27 --> n34
  n28 --> n56
  n28 --> n57
  n28 --> n58
  n28 --> n59
  n29 --> n60
  n29 --> n61
  n29 --> n62
  n30 --> n63
  n30 --> n64
  n30 --> n59
  n30 --> n65
  n31 --> n66
  n31 --> n67
  n31 --> n68
  n31 --> n34
  n32 --> n69
  n33 --> n25
  n33 --> n26
  n34 --> n25
  n35 --> n70
  n35 --> n33
  n37 --> n38
  n38 --> n71
  n38 --> n72
  n40 --> n73
  n42 --> n26
  n44 --> n74
  n44 --> n75
  n44 --> n76
  n44 --> n43
  n45 --> n77
  n45 --> n78
  n45 --> n46
  n47 --> n79
  n54 --> n78
  n54 --> n52
  n59 --> n47
  n62 --> n58
  n65 --> n47
  n67 --> n34
  n68 --> n34
  n69 --> n34
  n69 --> n26
  n74 --> n10
  n75 --> n43
  n76 --> n75
  t0["+4 more"]:::faint
  n47 -.- t0
  t1["+3 more"]:::faint
  n50 -.- t1
  t2["+2 more"]:::faint
  n51 -.- t2
  t3["+2 more"]:::faint
  n52 -.- t3
  t4["+10 more"]:::faint
  n54 -.- t4
  t5["+1 more"]:::faint
  n56 -.- t5
  t6["+2 more"]:::faint
  n59 -.- t6
  t7["+1 more"]:::faint
  n62 -.- t7
  t8["+4 more"]:::faint
  n64 -.- t8
  t9["+1 more"]:::faint
  n65 -.- t9
  t10["+4 more"]:::faint
  n66 -.- t10
  t11["+2 more"]:::faint
  n67 -.- t11
  t12["+2 more"]:::faint
  n68 -.- t12
  t13["+1 more"]:::faint
  n73 -.- t13
  t14["+1 more"]:::faint
  n78 -.- t14
  t15["+2 more"]:::faint
  n79 -.- t15
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/meetups/[id]/page.tsx::MeetupDetailsPage`

80 functions, 103 calls, 50 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/meetups/[id]/page.tsx"]
    n0["MeetupDetailsPage<br/><small>app/meetups/[id]/page.tsx:44</small>"]
    n3["loadMeetup<br/><small>app/meetups/[id]/page.tsx:30</small>"]
  end
  subgraph g1["app/meetups/[id]/MeetupReactions.tsx"]
    n1["MeetupReactions<br/><small>app/meetups/[id]/MeetupReactions.tsx:5</small>"]
  end
  subgraph g2["app/meetups/[id]/MeetupStartTime.tsx"]
    n2["MeetupStartTime<br/><small>app/meetups/[id]/MeetupStartTime.tsx:9</small>"]
  end
  subgraph g3["components/feed/MeetupCategoryBadge.tsx"]
    n4["MeetupCategoryBadge<br/><small>components/feed/MeetupCategoryBadge.tsx:4</small>"]
  end
  subgraph g4["components/forms/CancelMeetupForm.tsx"]
    n5["CancelMeetupForm<br/><small>components/forms/CancelMeetupForm.tsx:8</small>"]
  end
  subgraph g5["components/forms/LocationPreview.tsx"]
    n6["LocationPreview<br/><small>components/forms/LocationPreview.tsx:56</small>"]
    n25["LocationPhoto<br/><small>components/forms/LocationPreview.tsx:11</small>"]
  end
  subgraph g6["components/layout/MartletNav.tsx"]
    n7["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g7["components/map/MeetupLocationMap.tsx"]
    n8["MeetupLocationMap<br/><small>components/map/MeetupLocationMap.tsx:32</small>"]
    n35["MapLibreLocationMap<br/><small>components/map/MeetupLocationMap.tsx:36</small>"]
    n77["MapLibreLocationMap.stopOrbit<br/><small>components/map/MeetupLocationMap.tsx:112</small>"]
  end
  subgraph g8["components/map/explore-link.ts"]
    n9["exploreMeetupHref<br/><small>components/map/explore-link.ts:4</small>"]
  end
  subgraph g9["components/meetups/AddToCalendar.tsx"]
    n10["AddToCalendar<br/><small>components/meetups/AddToCalendar.tsx:13</small>"]
    n36["AddToCalendar.pageUrl<br/><small>components/meetups/AddToCalendar.tsx:14</small>"]
  end
  subgraph g10["components/meetups/MeetupAlbumSection.tsx"]
    n11["MeetupAlbumSection<br/><small>components/meetups/MeetupAlbumSection.tsx:15</small>"]
    n39["loadClock<br/><small>components/meetups/MeetupAlbumSection.tsx:8</small>"]
  end
  subgraph g11["components/social/FlapButton.tsx"]
    n12["FlapButton<br/><small>components/social/FlapButton.tsx:8</small>"]
  end
  subgraph g12["components/social/PeckButton.tsx"]
    n13["PeckButton<br/><small>components/social/PeckButton.tsx:12</small>"]
  end
  subgraph g13["components/transit/NearestMetro.tsx"]
    n14["NearestMetro<br/><small>components/transit/NearestMetro.tsx:9</small>"]
  end
  subgraph g14["components/weather/MeetupWeather.tsx"]
    n15["MeetupWeather<br/><small>components/weather/MeetupWeather.tsx:5</small>"]
  end
  subgraph g15["lib/locations.ts"]
    n16["findCampusLocationForMeetup<br/><small>lib/locations.ts:36</small>"]
  end
  subgraph g16["lib/meetup-location.ts"]
    n17["hasMeetupCoordinates<br/><small>lib/meetup-location.ts:11</small>"]
  end
  subgraph g17["lib/meetup-window.ts"]
    n18["endsAtMs<br/><small>lib/meetup-window.ts:12</small>"]
    n19["formatDuration<br/><small>lib/meetup-window.ts:25</small>"]
    n23["meetupPhase<br/><small>lib/meetup-window.ts:19</small>"]
  end
  subgraph g18["lib/places.ts"]
    n20["getPlace<br/><small>lib/places.ts:58</small>"]
    n51["client<br/><small>lib/places.ts:35</small>"]
  end
  subgraph g19["lib/stm.ts"]
    n21["liveStatusMatters<br/><small>lib/stm.ts:64</small>"]
  end
  subgraph g20["components/forms/meetup-viewer.ts"]
    n22["getMeetupViewer<br/><small>components/forms/meetup-viewer.ts:5</small>"]
  end
  subgraph g21["lib/meetups.ts"]
    n24["getMeetup<br/><small>lib/meetups.ts:171</small>"]
    n54["currentUserId<br/><small>lib/meetups.ts:72</small>"]
    n55["guestMeetups<br/><small>lib/meetups.ts:115</small>"]
    n56["toSummary<br/><small>lib/meetups.ts:98</small>"]
    n57["userReactions<br/><small>lib/meetups.ts:78</small>"]
  end
  subgraph g22["components/auth/AuthStatus.tsx"]
    n26["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g23["components/layout/AccountMenu.tsx"]
    n27["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n61["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g24["components/layout/MartletNavLinks.tsx"]
    n28["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n64["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n65["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g25["components/layout/ThemeSwitch.tsx"]
    n29["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g26["components/notifications/NotificationBell.tsx"]
    n30["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g27["lib/board.ts"]
    n31["isModerator<br/><small>lib/board.ts:163</small>"]
    n73["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g28["lib/supabase/auth.ts"]
    n32["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g29["lib/supabase/env.ts"]
    n33["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n52["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g30["components/map/GoogleLocationMap.tsx"]
    n34["GoogleLocationMap<br/><small>components/map/GoogleLocationMap.tsx:9</small>"]
    n74["GoogleLocationMap.stop<br/><small>components/map/GoogleLocationMap.tsx:94</small>"]
  end
  subgraph g31["lib/calendar.ts"]
    n37["googleCalendarUrl<br/><small>lib/calendar.ts:47</small>"]
  end
  subgraph g32["components/meetups/MeetupAlbum.tsx"]
    n38["MeetupAlbum<br/><small>components/meetups/MeetupAlbum.tsx:27</small>"]
  end
  subgraph g33["lib/meetup-photos.ts"]
    n40["getMeetupAlbum<br/><small>lib/meetup-photos.ts:37</small>"]
  end
  subgraph g34["components/social/ReactionButton.tsx"]
    n41["ReactionButton<br/><small>components/social/ReactionButton.tsx:24</small>"]
  end
  subgraph g35["components/transit/NearestMetroStatus.tsx"]
    n42["NearestMetroStatus<br/><small>components/transit/NearestMetroStatus.tsx:7</small>"]
  end
  subgraph g36["lib/transit.ts"]
    n43["nearestStation<br/><small>lib/transit.ts:23</small>"]
  end
  subgraph g37["components/weather/WeatherIcon.tsx"]
    n44["WeatherIcon<br/><small>components/weather/WeatherIcon.tsx:5</small>"]
  end
  subgraph g38["lib/weather.ts"]
    n45["describeWeather<br/><small>lib/weather.ts:16</small>"]
    n46["forecastAt<br/><small>lib/weather.ts:79</small>"]
    n47["formatTemp<br/><small>lib/weather.ts:104</small>"]
    n48["getCampusWeather<br/><small>lib/weather.ts:111</small>"]
    n49["weatherTip<br/><small>lib/weather.ts:93</small>"]
  end
  subgraph g39["lib/place-kinds.ts"]
    n50["isPlaceKind<br/><small>lib/place-kinds.ts:14</small>"]
  end
  subgraph g40["lib/supabase/server.ts"]
    n53["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g41["lib/mock-meetups.ts"]
    n58["getMockMeetups<br/><small>lib/mock-meetups.ts:38</small>"]
  end
  subgraph g42["components/auth/SignOutButton.tsx"]
    n59["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g43["components/achievements/useEarned.ts"]
    n60["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
  end
  subgraph g44["components/layout/useMenu.ts"]
    n62["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g45["lib/useColorMode.ts"]
    n63["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n67["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n68["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n69["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
  end
  subgraph g46["components/layout/MoreNavItem.tsx"]
    n66["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
  end
  subgraph g47["components/meetups/PhotoPurge.tsx"]
    n70["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g48["lib/notifications.ts"]
    n71["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n72["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
  end
  subgraph g49["components/map/ShowMeAndPlaceButton.tsx"]
    n75["ShowMeAndPlaceButton<br/><small>components/map/ShowMeAndPlaceButton.tsx:23</small>"]
  end
  subgraph g50["lib/google-maps.ts"]
    n76["loadGoogleLibrary<br/><small>lib/google-maps.ts:11</small>"]
  end
  subgraph g51["components/map/map-mode.ts"]
    n78["initialMapStyle<br/><small>components/map/map-mode.ts:14</small>"]
    n79["trackMapStyle<br/><small>components/map/map-mode.ts:17</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n0 --> n9
  n0 --> n10
  n0 --> n11
  n0 --> n12
  n0 --> n13
  n0 --> n14
  n0 --> n15
  n0 --> n16
  n0 --> n17
  n0 --> n18
  n0 --> n19
  n0 --> n20
  n0 --> n21
  n3 --> n22
  n3 --> n23
  n3 --> n24
  n6 --> n25
  n6 --> n8
  n7 --> n26
  n7 --> n27
  n7 --> n28
  n7 --> n29
  n7 --> n30
  n7 --> n31
  n7 --> n32
  n7 --> n33
  n8 --> n34
  n8 --> n35
  n10 --> n36
  n10 --> n37
  n11 --> n38
  n11 --> n39
  n11 --> n40
  n12 --> n41
  n13 --> n41
  n14 --> n42
  n14 --> n43
  n15 --> n44
  n15 --> n45
  n15 --> n46
  n15 --> n47
  n15 --> n48
  n15 --> n49
  n20 --> n50
  n20 --> n51
  n20 --> n33
  n22 --> n52
  n22 --> n53
  n23 --> n18
  n24 --> n54
  n24 --> n55
  n24 --> n56
  n24 --> n57
  n24 --> n58
  n24 --> n33
  n24 --> n53
  n26 --> n59
  n26 --> n33
  n27 --> n60
  n27 --> n61
  n27 --> n62
  n27 --> n63
  n28 --> n64
  n28 --> n65
  n28 --> n66
  n29 --> n67
  n29 --> n68
  n29 --> n63
  n29 --> n69
  n30 --> n70
  n30 --> n71
  n30 --> n72
  n30 --> n33
  n31 --> n73
  n32 --> n52
  n32 --> n53
  n33 --> n52
  n34 --> n74
  n34 --> n75
  n34 --> n76
  n35 --> n77
  n35 --> n75
  n35 --> n78
  n35 --> n79
  n37 --> n18
  n44 --> n45
  n49 --> n45
  n51 --> n53
  n53 --> n52
  n55 --> n56
  n66 --> n62
  n71 --> n33
  n72 --> n33
  n73 --> n33
  n73 --> n53
  t0["+8 more"]:::faint
  n35 -.- t0
  t1["+2 more"]:::faint
  n37 -.- t1
  t2["+4 more"]:::faint
  n38 -.- t2
  t3["+3 more"]:::faint
  n39 -.- t3
  t4["+2 more"]:::faint
  n40 -.- t4
  t5["+2 more"]:::faint
  n42 -.- t5
  t6["+1 more"]:::faint
  n43 -.- t6
  t7["+2 more"]:::faint
  n48 -.- t7
  t8["+2 more"]:::faint
  n56 -.- t8
  t9["+1 more"]:::faint
  n58 -.- t9
  t10["+1 more"]:::faint
  n60 -.- t10
  t11["+3 more"]:::faint
  n63 -.- t11
  t12["+1 more"]:::faint
  n66 -.- t12
  t13["+4 more"]:::faint
  n68 -.- t13
  t14["+2 more"]:::faint
  n69 -.- t14
  t15["+4 more"]:::faint
  n70 -.- t15
  t16["+2 more"]:::faint
  n71 -.- t16
  t17["+2 more"]:::faint
  n72 -.- t17
  t18["+1 more"]:::faint
  n75 -.- t18
  t19["+2 more"]:::faint
  n78 -.- t19
  t20["+1 more"]:::faint
  n79 -.- t20
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/meetups/new/page.tsx::CreateMeetupPage`

80 functions, 113 calls, 34 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/meetups/new/page.tsx"]
    n0["CreateMeetupPage<br/><small>app/meetups/new/page.tsx:15</small>"]
  end
  subgraph g1["components/forms/MeetupForm.tsx"]
    n1["MeetupForm<br/><small>components/forms/MeetupForm.tsx:45</small>"]
    n13["FieldError<br/><small>components/forms/MeetupForm.tsx:27</small>"]
    n14["MeetupForm.fieldErrorProps<br/><small>components/forms/MeetupForm.tsx:90</small>"]
  end
  subgraph g2["components/forms/meetup-viewer.ts"]
    n2["getMeetupViewer<br/><small>components/forms/meetup-viewer.ts:5</small>"]
  end
  subgraph g3["components/layout/MartletNav.tsx"]
    n3["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g4["lib/courses.ts"]
    n4["listMyCourses<br/><small>lib/courses.ts:44</small>"]
  end
  subgraph g5["lib/groups.ts"]
    n5["listGroups<br/><small>lib/groups.ts:61</small>"]
    n31["client<br/><small>lib/groups.ts:40</small>"]
    n32["myRoles<br/><small>lib/groups.ts:54</small>"]
    n33["toGroup<br/><small>lib/groups.ts:27</small>"]
  end
  subgraph g6["lib/places.ts"]
    n6["listPlaces<br/><small>lib/places.ts:42</small>"]
    n35["client<br/><small>lib/places.ts:35</small>"]
  end
  subgraph g7["lib/supabase/env.ts"]
    n7["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n21["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g8["components/courses/MeetupCoursePicker.tsx"]
    n8["MeetupCoursePicker<br/><small>components/courses/MeetupCoursePicker.tsx:12</small>"]
  end
  subgraph g9["components/forms/GooglePlaceSearch.tsx"]
    n9["GooglePlaceSearch<br/><small>components/forms/GooglePlaceSearch.tsx:9</small>"]
  end
  subgraph g10["components/forms/LocationPickerMap.tsx"]
    n10["LocationPickerMap<br/><small>components/forms/LocationPickerMap.tsx:30</small>"]
    n40["LocationPickerMap.add<br/><small>components/forms/LocationPickerMap.tsx:42</small>"]
    n41["highlight<br/><small>components/forms/LocationPickerMap.tsx:14</small>"]
  end
  subgraph g11["components/forms/LocationPreview.tsx"]
    n11["LocationPreview<br/><small>components/forms/LocationPreview.tsx:56</small>"]
    n45["LocationPhoto<br/><small>components/forms/LocationPreview.tsx:11</small>"]
  end
  subgraph g12["components/forms/MeetupCategoryPicker.tsx"]
    n12["MeetupCategoryPicker<br/><small>components/forms/MeetupCategoryPicker.tsx:18</small>"]
  end
  subgraph g13["components/forms/useFutureLocalTime.ts"]
    n15["useFutureLocalTime<br/><small>components/forms/useFutureLocalTime.ts:6</small>"]
  end
  subgraph g14["components/map/MeetupLocationMap.tsx"]
    n16["MeetupLocationMap<br/><small>components/map/MeetupLocationMap.tsx:32</small>"]
    n46["MapLibreLocationMap<br/><small>components/map/MeetupLocationMap.tsx:36</small>"]
  end
  subgraph g15["lib/local-date-time.ts"]
    n17["formatLocalMinute<br/><small>lib/local-date-time.ts:3</small>"]
  end
  subgraph g16["lib/locations.ts"]
    n18["getCampusLocation<br/><small>lib/locations.ts:28</small>"]
  end
  subgraph g17["lib/meetup-form.ts"]
    n19["placeIdOf<br/><small>lib/meetup-form.ts:13</small>"]
  end
  subgraph g18["lib/meetup-window.ts"]
    n20["formatDuration<br/><small>lib/meetup-window.ts:25</small>"]
  end
  subgraph g19["lib/supabase/server.ts"]
    n22["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g20["components/auth/AuthStatus.tsx"]
    n23["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g21["components/layout/AccountMenu.tsx"]
    n24["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n49["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g22["components/layout/MartletNavLinks.tsx"]
    n25["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n52["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n53["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g23["components/layout/ThemeSwitch.tsx"]
    n26["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g24["components/notifications/NotificationBell.tsx"]
    n27["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g25["lib/board.ts"]
    n28["isModerator<br/><small>lib/board.ts:163</small>"]
    n61["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g26["lib/supabase/auth.ts"]
    n29["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n30["requireUser<br/><small>lib/supabase/auth.ts:43</small>"]
    n62["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g27["lib/place-kinds.ts"]
    n34["isPlaceKind<br/><small>lib/place-kinds.ts:14</small>"]
  end
  subgraph g28["components/courses/CourseSearch.tsx"]
    n36["CourseSearch<br/><small>components/courses/CourseSearch.tsx:17</small>"]
    n64["CourseSearch.changeQuery<br/><small>components/courses/CourseSearch.tsx:41</small>"]
    n65["CourseSearch.pick<br/><small>components/courses/CourseSearch.tsx:51</small>"]
  end
  subgraph g29["components/map/GoogleLocationMap.tsx"]
    n37["GoogleLocationMap<br/><small>components/map/GoogleLocationMap.tsx:9</small>"]
    n67["GoogleLocationMap.stop<br/><small>components/map/GoogleLocationMap.tsx:94</small>"]
  end
  subgraph g30["lib/google-maps.ts"]
    n38["loadGoogleLibrary<br/><small>lib/google-maps.ts:11</small>"]
  end
  subgraph g31["components/achievements/earn.ts"]
    n39["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n70["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n71["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n72["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g32["components/map/map-config.ts"]
    n42["createCampusMap<br/><small>components/map/map-config.ts:23</small>"]
  end
  subgraph g33["components/map/pixel-markers.ts"]
    n43["campusMarker<br/><small>components/map/pixel-markers.ts:28</small>"]
    n44["placeMarker<br/><small>components/map/pixel-markers.ts:24</small>"]
    n77["element<br/><small>components/map/pixel-markers.ts:13</small>"]
  end
  subgraph g34["components/auth/SignOutButton.tsx"]
    n47["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g35["components/achievements/useEarned.ts"]
    n48["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
  end
  subgraph g36["components/layout/useMenu.ts"]
    n50["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g37["lib/useColorMode.ts"]
    n51["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n55["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n56["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n57["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
  end
  subgraph g38["components/layout/MoreNavItem.tsx"]
    n54["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
  end
  subgraph g39["components/meetups/PhotoPurge.tsx"]
    n58["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g40["lib/notifications.ts"]
    n59["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n60["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
  end
  subgraph g41["app/profile/course-actions.ts"]
    n63["findCourses<br/><small>app/profile/course-actions.ts:10</small>"]
  end
  subgraph g42["lib/course-codes.ts"]
    n66["normalizeCourseQuery<br/><small>lib/course-codes.ts:19</small>"]
  end
  subgraph g43["components/map/ShowMeAndPlaceButton.tsx"]
    n68["ShowMeAndPlaceButton<br/><small>components/map/ShowMeAndPlaceButton.tsx:23</small>"]
  end
  subgraph g44["app/achievements/actions.ts"]
    n69["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g45["lib/achievement-catalog.ts"]
    n73["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g46["components/map/map-mode.ts"]
    n74["initialMapStyle<br/><small>components/map/map-mode.ts:14</small>"]
    n75["trackMapStyle<br/><small>components/map/map-mode.ts:17</small>"]
  end
  subgraph g47["components/map/mcgill-buildings.ts"]
    n76["showMcgillBuildings<br/><small>components/map/mcgill-buildings.ts:18</small>"]
  end
  subgraph g48["lib/pixel/pins.ts"]
    n78["campusPinSprite<br/><small>lib/pixel/pins.ts:66</small>"]
    n79["placePinSprite<br/><small>lib/pixel/pins.ts:53</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n1 --> n11
  n1 --> n12
  n1 --> n13
  n1 --> n14
  n1 --> n15
  n1 --> n16
  n1 --> n17
  n1 --> n18
  n1 --> n19
  n1 --> n20
  n2 --> n21
  n2 --> n22
  n3 --> n23
  n3 --> n24
  n3 --> n25
  n3 --> n26
  n3 --> n27
  n3 --> n28
  n3 --> n29
  n3 --> n7
  n4 --> n30
  n4 --> n7
  n4 --> n22
  n5 --> n31
  n5 --> n32
  n5 --> n33
  n5 --> n7
  n6 --> n34
  n6 --> n35
  n6 --> n7
  n7 --> n21
  n8 --> n36
  n9 --> n37
  n9 --> n38
  n10 --> n39
  n10 --> n40
  n10 --> n41
  n10 --> n42
  n10 --> n43
  n10 --> n44
  n11 --> n45
  n11 --> n16
  n16 --> n37
  n16 --> n46
  n22 --> n21
  n23 --> n47
  n23 --> n7
  n24 --> n48
  n24 --> n49
  n24 --> n50
  n24 --> n51
  n25 --> n52
  n25 --> n53
  n25 --> n54
  n26 --> n55
  n26 --> n56
  n26 --> n51
  n26 --> n57
  n27 --> n58
  n27 --> n59
  n27 --> n60
  n27 --> n7
  n28 --> n61
  n29 --> n21
  n29 --> n22
  n30 --> n62
  n30 --> n29
  n31 --> n22
  n35 --> n22
  n36 --> n63
  n36 --> n64
  n36 --> n65
  n36 --> n66
  n37 --> n67
  n37 --> n68
  n37 --> n38
  n39 --> n69
  n39 --> n70
  n39 --> n71
  n39 --> n72
  n39 --> n73
  n42 --> n74
  n42 --> n75
  n42 --> n76
  n43 --> n77
  n43 --> n78
  n44 --> n77
  n44 --> n79
  n46 --> n68
  n46 --> n74
  n46 --> n75
  n46 --> n76
  n46 --> n44
  n51 --> n39
  n54 --> n50
  n57 --> n39
  n59 --> n7
  n60 --> n7
  n61 --> n7
  n61 --> n22
  n64 --> n66
  n65 --> n64
  n69 --> n73
  t0["+7 more"]:::faint
  n46 -.- t0
  t1["+1 more"]:::faint
  n48 -.- t1
  t2["+2 more"]:::faint
  n51 -.- t2
  t3["+1 more"]:::faint
  n54 -.- t3
  t4["+4 more"]:::faint
  n56 -.- t4
  t5["+1 more"]:::faint
  n57 -.- t5
  t6["+4 more"]:::faint
  n58 -.- t6
  t7["+2 more"]:::faint
  n59 -.- t7
  t8["+2 more"]:::faint
  n60 -.- t8
  t9["+1 more"]:::faint
  n63 -.- t9
  t10["+1 more"]:::faint
  n68 -.- t10
  t11["+1 more"]:::faint
  n69 -.- t11
  t12["+2 more"]:::faint
  n74 -.- t12
  t13["+1 more"]:::faint
  n75 -.- t13
  t14["+1 more"]:::faint
  n76 -.- t14
  t15["+1 more"]:::faint
  n77 -.- t15
  t16["+1 more"]:::faint
  n78 -.- t16
  t17["+1 more"]:::faint
  n79 -.- t17
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/meetups/page.tsx::MeetupsPage`

80 functions, 105 calls, 82 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/meetups/page.tsx"]
    n0["MeetupsPage<br/><small>app/meetups/page.tsx:125</small>"]
    n1["FeedLoading<br/><small>app/meetups/page.tsx:107</small>"]
    n2["PastMeetups<br/><small>app/meetups/page.tsx:67</small>"]
    n3["UpcomingMeetups<br/><small>app/meetups/page.tsx:78</small>"]
    n31["GuestBanner<br/><small>app/meetups/page.tsx:54</small>"]
    n32["loadUpcomingMeetups<br/><small>app/meetups/page.tsx:39</small>"]
  end
  subgraph g1["components/brain/BrainWidget.tsx"]
    n4["BrainWidget<br/><small>components/brain/BrainWidget.tsx:7</small>"]
  end
  subgraph g2["components/events/MontrealWidget.tsx"]
    n5["MontrealWidget<br/><small>components/events/MontrealWidget.tsx:7</small>"]
  end
  subgraph g3["components/feed/DashboardWidgets.tsx"]
    n6["DashboardWidgets<br/><small>components/feed/DashboardWidgets.tsx:26</small>"]
    n44["DashboardWidgets.dragProps<br/><small>components/feed/DashboardWidgets.tsx:48</small>"]
    n45["DashboardWidgets.move<br/><small>components/feed/DashboardWidgets.tsx:42</small>"]
    n46["DashboardWidgets.save<br/><small>components/feed/DashboardWidgets.tsx:33</small>"]
  end
  subgraph g4["components/feed/FeedViewToggle.tsx"]
    n7["FeedViewToggle<br/><small>components/feed/FeedViewToggle.tsx:12</small>"]
  end
  subgraph g5["components/feed/GettingStarted.tsx"]
    n8["GettingStarted<br/><small>components/feed/GettingStarted.tsx:56</small>"]
    n48["GettingStarted.mark<br/><small>components/feed/GettingStarted.tsx:63</small>"]
    n49["parse<br/><small>components/feed/GettingStarted.tsx:21</small>"]
    n50["write<br/><small>components/feed/GettingStarted.tsx:30</small>"]
  end
  subgraph g6["components/feed/HeroCarousel.tsx"]
    n9["HeroCarousel<br/><small>components/feed/HeroCarousel.tsx:20</small>"]
    n51["HeroCarousel.navigate<br/><small>components/feed/HeroCarousel.tsx:42</small>"]
  end
  subgraph g7["components/feed/MarkVisited.tsx"]
    n10["MarkVisited<br/><small>components/feed/MarkVisited.tsx:8</small>"]
  end
  subgraph g8["components/feed/TodayStrip.tsx"]
    n11["TodayStrip<br/><small>components/feed/TodayStrip.tsx:6</small>"]
  end
  subgraph g9["components/game/FlightLeaderboard.tsx"]
    n12["FlightLeaderboard<br/><small>components/game/FlightLeaderboard.tsx:13</small>"]
    n57["FlightLeaderboard.load<br/><small>components/game/FlightLeaderboard.tsx:18</small>"]
  end
  subgraph g10["components/game/MartletFlight.tsx"]
    n13["MartletFlight<br/><small>components/game/MartletFlight.tsx:34</small>"]
    n60["MartletFlight.reset<br/><small>components/game/MartletFlight.tsx:77</small>"]
    n61["MartletFlight.resize<br/><small>components/game/MartletFlight.tsx:87</small>"]
    n62["MartletFlight.spawn<br/><small>components/game/MartletFlight.tsx:81</small>"]
    n63["readBest<br/><small>components/game/MartletFlight.tsx:29</small>"]
  end
  subgraph g11["components/layout/MartletNav.tsx"]
    n14["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g12["components/news/DailyCard.tsx"]
    n15["DailyCard<br/><small>components/news/DailyCard.tsx:5</small>"]
  end
  subgraph g13["components/news/NewsPreview.tsx"]
    n16["NewsPreview<br/><small>components/news/NewsPreview.tsx:7</small>"]
  end
  subgraph g14["components/reso/MetroStatus.tsx"]
    n17["MetroAlertCard<br/><small>components/reso/MetroStatus.tsx:29</small>"]
    n76["label<br/><small>components/reso/MetroStatus.tsx:6</small>"]
  end
  subgraph g15["components/trends/TrendPanel.tsx"]
    n18["TrendPanel<br/><small>components/trends/TrendPanel.tsx:45</small>"]
    n19["TrendPanelLoading<br/><small>components/trends/TrendPanel.tsx:34</small>"]
  end
  subgraph g16["components/weather/WeatherWidget.tsx"]
    n20["WeatherWidget<br/><small>components/weather/WeatherWidget.tsx:12</small>"]
    n21["WeatherWidgetLoading<br/><small>components/weather/WeatherWidget.tsx:72</small>"]
  end
  subgraph g17["lib/dashboard.ts"]
    n22["parseLayout<br/><small>lib/dashboard.ts:38</small>"]
    n23["visibleWidgets<br/><small>lib/dashboard.ts:66</small>"]
    n47["toggleWidget<br/><small>lib/dashboard.ts:61</small>"]
  end
  subgraph g18["lib/meetup-calendar.ts"]
    n24["feedLayout<br/><small>lib/meetup-calendar.ts:8</small>"]
  end
  subgraph g19["lib/supabase/auth.ts"]
    n25["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g20["lib/supabase/env.ts"]
    n26["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
  end
  subgraph g21["lib/trend-validation.ts"]
    n27["isValidTrendType<br/><small>lib/trend-validation.ts:66</small>"]
  end
  subgraph g22["components/feed/FeedUnavailable.tsx"]
    n28["FeedUnavailable<br/><small>components/feed/FeedUnavailable.tsx:7</small>"]
  end
  subgraph g23["components/feed/PastMeetupList.tsx"]
    n29["PastMeetupList<br/><small>components/feed/PastMeetupList.tsx:15</small>"]
  end
  subgraph g24["lib/meetups.ts"]
    n30["listPastMeetups<br/><small>lib/meetups.ts:145</small>"]
  end
  subgraph g25["components/feed/MeetupFeed.tsx"]
    n33["MeetupFeed<br/><small>components/feed/MeetupFeed.tsx:15</small>"]
  end
  subgraph g26["components/groups/GroupsForYou.tsx"]
    n34["GroupsForYou<br/><small>components/groups/GroupsForYou.tsx:7</small>"]
  end
  subgraph g27["lib/courses.ts"]
    n35["listMyCourses<br/><small>lib/courses.ts:44</small>"]
  end
  subgraph g28["lib/groups.ts"]
    n36["listGroupsForYou<br/><small>lib/groups.ts:81</small>"]
  end
  subgraph g29["components/brain/BrainChecklist.tsx"]
    n37["BrainChecklist<br/><small>components/brain/BrainChecklist.tsx:27</small>"]
  end
  subgraph g30["lib/brain.ts"]
    n38["brainSet<br/><small>lib/brain.ts:100</small>"]
  end
  subgraph g31["components/events/EventCard.tsx"]
    n39["EventCard<br/><small>components/events/EventCard.tsx:18</small>"]
  end
  subgraph g32["lib/montreal-events.ts"]
    n40["getMontrealEvents<br/><small>lib/montreal-events.ts:166</small>"]
    n41["isOngoing<br/><small>lib/montreal-events.ts:133</small>"]
    n42["montrealDay<br/><small>lib/montreal-events.ts:125</small>"]
    n43["startDay<br/><small>lib/montreal-events.ts:130</small>"]
  end
  subgraph g33["components/weather/WeatherIcon.tsx"]
    n52["WeatherIcon<br/><small>components/weather/WeatherIcon.tsx:5</small>"]
  end
  subgraph g34["lib/daily.ts"]
    n53["dailyPicks<br/><small>lib/daily.ts:46</small>"]
  end
  subgraph g35["lib/weather.ts"]
    n54["describeWeather<br/><small>lib/weather.ts:16</small>"]
    n55["formatTemp<br/><small>lib/weather.ts:104</small>"]
    n56["getCampusWeather<br/><small>lib/weather.ts:111</small>"]
  end
  subgraph g36["app/play/actions.ts"]
    n58["startRunAction<br/><small>app/play/actions.ts:7</small>"]
  end
  subgraph g37["components/avatar/look.ts"]
    n59["readLook<br/><small>components/avatar/look.ts:30</small>"]
  end
  subgraph g38["components/pixel/Gamepad.tsx"]
    n64["Gamepad<br/><small>components/pixel/Gamepad.tsx:60</small>"]
    n65["HandheldExit<br/><small>components/pixel/Gamepad.tsx:43</small>"]
    n66["useHandheld<br/><small>components/pixel/Gamepad.tsx:24</small>"]
  end
  subgraph g39["lib/useColorMode.ts"]
    n67["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
  end
  subgraph g40["components/auth/AuthStatus.tsx"]
    n68["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g41["components/layout/AccountMenu.tsx"]
    n69["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
  end
  subgraph g42["components/layout/MartletNavLinks.tsx"]
    n70["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
  end
  subgraph g43["components/layout/ThemeSwitch.tsx"]
    n71["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g44["components/notifications/NotificationBell.tsx"]
    n72["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g45["lib/board.ts"]
    n73["isModerator<br/><small>lib/board.ts:163</small>"]
  end
  subgraph g46["components/news/NewsList.tsx"]
    n74["NewsList<br/><small>components/news/NewsList.tsx:7</small>"]
  end
  subgraph g47["lib/mcgill-news.ts"]
    n75["getMcGillNews<br/><small>lib/mcgill-news.ts:89</small>"]
  end
  subgraph g48["lib/stm.ts"]
    n77["disrupted<br/><small>lib/stm.ts:57</small>"]
    n78["getMetroStatus<br/><small>lib/stm.ts:68</small>"]
  end
  subgraph g49["components/board/BoardControls.tsx"]
    n79["ReportButton<br/><small>components/board/BoardControls.tsx:38</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n0 --> n9
  n0 --> n10
  n0 --> n11
  n0 --> n12
  n0 --> n13
  n0 --> n14
  n0 --> n15
  n0 --> n16
  n0 --> n17
  n0 --> n18
  n0 --> n19
  n0 --> n20
  n0 --> n21
  n0 --> n22
  n0 --> n23
  n0 --> n24
  n0 --> n25
  n0 --> n26
  n0 --> n27
  n2 --> n28
  n2 --> n29
  n2 --> n30
  n3 --> n31
  n3 --> n32
  n3 --> n28
  n3 --> n33
  n3 --> n34
  n3 --> n35
  n3 --> n36
  n3 --> n25
  n3 --> n26
  n4 --> n37
  n4 --> n38
  n5 --> n39
  n5 --> n40
  n5 --> n41
  n5 --> n42
  n5 --> n43
  n6 --> n44
  n6 --> n45
  n6 --> n46
  n6 --> n47
  n6 --> n23
  n8 --> n48
  n8 --> n49
  n8 --> n50
  n9 --> n51
  n11 --> n52
  n11 --> n53
  n11 --> n54
  n11 --> n55
  n11 --> n56
  n12 --> n57
  n13 --> n58
  n13 --> n59
  n13 --> n60
  n13 --> n61
  n13 --> n62
  n13 --> n63
  n13 --> n64
  n13 --> n65
  n13 --> n66
  n13 --> n67
  n14 --> n68
  n14 --> n69
  n14 --> n70
  n14 --> n71
  n14 --> n72
  n14 --> n73
  n14 --> n25
  n14 --> n26
  n15 --> n53
  n16 --> n74
  n16 --> n75
  n17 --> n76
  n17 --> n77
  n17 --> n78
  n18 --> n79
  n18 --> n25
  n18 --> n26
  n20 --> n52
  n20 --> n54
  n20 --> n55
  n30 --> n26
  n35 --> n26
  n36 --> n26
  n40 --> n42
  n41 --> n43
  n43 --> n42
  n44 --> n45
  n45 --> n46
  n46 --> n23
  n48 --> n50
  n52 --> n54
  n68 --> n26
  n71 --> n67
  n72 --> n26
  t0["+4 more"]:::faint
  n18 -.- t0
  t1["+3 more"]:::faint
  n20 -.- t1
  t2["+1 more"]:::faint
  n22 -.- t2
  t3["+2 more"]:::faint
  n25 -.- t3
  t4["+1 more"]:::faint
  n26 -.- t4
  t5["+2 more"]:::faint
  n29 -.- t5
  t6["+4 more"]:::faint
  n30 -.- t6
  t7["+2 more"]:::faint
  n32 -.- t7
  t8["+8 more"]:::faint
  n33 -.- t8
  t9["+1 more"]:::faint
  n34 -.- t9
  t10["+2 more"]:::faint
  n35 -.- t10
  t11["+3 more"]:::faint
  n36 -.- t11
  t12["+3 more"]:::faint
  n37 -.- t12
  t13["+2 more"]:::faint
  n38 -.- t13
  t14["+1 more"]:::faint
  n39 -.- t14
  t15["+4 more"]:::faint
  n40 -.- t15
  t16["+1 more"]:::faint
  n43 -.- t16
  t17["+1 more"]:::faint
  n44 -.- t17
  t18["+2 more"]:::faint
  n45 -.- t18
  t19["+1 more"]:::faint
  n46 -.- t19
  t20["+1 more"]:::faint
  n53 -.- t20
  t21["+2 more"]:::faint
  n56 -.- t21
  t22["+1 more"]:::faint
  n57 -.- t22
  t23["+1 more"]:::faint
  n58 -.- t23
  t24["+1 more"]:::faint
  n59 -.- t24
  t25["+6 more"]:::faint
  n64 -.- t25
  t26["+1 more"]:::faint
  n66 -.- t26
  t27["+1 more"]:::faint
  n68 -.- t27
  t28["+4 more"]:::faint
  n69 -.- t28
  t29["+3 more"]:::faint
  n70 -.- t29
  t30["+3 more"]:::faint
  n71 -.- t30
  t31["+3 more"]:::faint
  n72 -.- t31
  t32["+1 more"]:::faint
  n73 -.- t32
  t33["+1 more"]:::faint
  n74 -.- t33
  t34["+2 more"]:::faint
  n75 -.- t34
  t35["+1 more"]:::faint
  n78 -.- t35
  t36["+2 more"]:::faint
  n79 -.- t36
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/moderation/page.tsx::ModerationPage`

80 functions, 114 calls, 12 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/moderation/page.tsx"]
    n0["ModerationPage<br/><small>app/moderation/page.tsx:15</small>"]
  end
  subgraph g1["components/board/ModerationActions.tsx"]
    n1["ModerationActions<br/><small>components/board/ModerationActions.tsx:9</small>"]
    n9["ModerationActions.act<br/><small>components/board/ModerationActions.tsx:11</small>"]
  end
  subgraph g2["components/layout/MartletNav.tsx"]
    n2["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g3["components/moderation/RestoreLocationButton.tsx"]
    n3["RestoreLocationButton<br/><small>components/moderation/RestoreLocationButton.tsx:6</small>"]
  end
  subgraph g4["components/places/SuggestionReview.tsx"]
    n4["SuggestionReview<br/><small>components/places/SuggestionReview.tsx:11</small>"]
    n18["SuggestionReview.review<br/><small>components/places/SuggestionReview.tsx:16</small>"]
  end
  subgraph g5["lib/board.ts"]
    n5["isModerator<br/><small>lib/board.ts:163</small>"]
    n6["listOpenReports<br/><small>lib/board.ts:171</small>"]
    n19["session<br/><small>lib/board.ts:37</small>"]
    n20["first<br/><small>lib/board.ts:35</small>"]
    n43["moderateContent<br/><small>lib/board.ts:237</small>"]
    n61["rpcError<br/><small>lib/board.ts:105</small>"]
  end
  subgraph g6["lib/location-moderation.ts"]
    n7["listHiddenLocations<br/><small>lib/location-moderation.ts:50</small>"]
    n41["restoreLocation<br/><small>lib/location-moderation.ts:57</small>"]
    n58["failure<br/><small>lib/location-moderation.ts:15</small>"]
  end
  subgraph g7["lib/places.ts"]
    n8["listPendingSuggestions<br/><small>lib/places.ts:105</small>"]
    n22["client<br/><small>lib/places.ts:35</small>"]
    n60["reviewSuggestion<br/><small>lib/places.ts:118</small>"]
  end
  subgraph g8["components/auth/AuthStatus.tsx"]
    n10["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g9["components/layout/AccountMenu.tsx"]
    n11["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n26["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g10["components/layout/MartletNavLinks.tsx"]
    n12["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n29["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n30["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g11["components/layout/ThemeSwitch.tsx"]
    n13["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g12["components/notifications/NotificationBell.tsx"]
    n14["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g13["lib/supabase/auth.ts"]
    n15["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n62["requireUser<br/><small>lib/supabase/auth.ts:43</small>"]
    n78["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g14["lib/supabase/env.ts"]
    n16["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n38["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g15["app/moderation/location-actions.ts"]
    n17["restoreLocationAction<br/><small>app/moderation/location-actions.ts:32</small>"]
    n39["friendly<br/><small>app/moderation/location-actions.ts:8</small>"]
    n40["refresh<br/><small>app/moderation/location-actions.ts:14</small>"]
  end
  subgraph g16["lib/supabase/server.ts"]
    n21["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g17["app/board/actions.ts"]
    n23["moderateAction<br/><small>app/board/actions.ts:120</small>"]
  end
  subgraph g18["components/auth/SignOutButton.tsx"]
    n24["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g19["components/achievements/useEarned.ts"]
    n25["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n44["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g20["components/layout/useMenu.ts"]
    n27["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g21["lib/useColorMode.ts"]
    n28["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n32["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n33["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n34["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n46["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n47["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n51["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n68["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g22["components/layout/MoreNavItem.tsx"]
    n31["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n48["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n69["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g23["components/meetups/PhotoPurge.tsx"]
    n35["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g24["lib/notifications.ts"]
    n36["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n37["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n56["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n57["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n76["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g25["app/places/actions.ts"]
    n42["reviewAction<br/><small>app/places/actions.ts:45</small>"]
    n59["friendly<br/><small>app/places/actions.ts:8</small>"]
  end
  subgraph g26["components/achievements/earn.ts"]
    n45["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n65["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n66["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n67["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g27["lib/custom-theme.ts"]
    n49["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n50["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n70["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n71["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
  end
  subgraph g28["app/creators/actions.ts"]
    n52["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g29["app/marketplace/actions.ts"]
    n53["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g30["app/meetups/[id]/photo-actions.ts"]
    n54["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g31["components/trends/actions.ts"]
    n55["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g32["lib/achievement-catalog.ts"]
    n63["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g33["app/achievements/actions.ts"]
    n64["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g34["lib/creators.ts"]
    n72["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g35["lib/marketplace.ts"]
    n73["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
  end
  subgraph g36["lib/meetup-photos.ts"]
    n74["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
  end
  subgraph g37["lib/trends.ts"]
    n75["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g38["lib/meetups.ts"]
    n77["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g39["lib/achievements.ts"]
    n79["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n1 --> n9
  n2 --> n10
  n2 --> n11
  n2 --> n12
  n2 --> n13
  n2 --> n14
  n2 --> n5
  n2 --> n15
  n2 --> n16
  n3 --> n17
  n4 --> n18
  n5 --> n19
  n6 --> n20
  n6 --> n19
  n7 --> n16
  n7 --> n21
  n8 --> n5
  n8 --> n22
  n8 --> n16
  n9 --> n23
  n10 --> n24
  n10 --> n16
  n11 --> n25
  n11 --> n26
  n11 --> n27
  n11 --> n28
  n12 --> n29
  n12 --> n30
  n12 --> n31
  n13 --> n32
  n13 --> n33
  n13 --> n28
  n13 --> n34
  n14 --> n35
  n14 --> n36
  n14 --> n37
  n14 --> n16
  n15 --> n38
  n15 --> n21
  n16 --> n38
  n17 --> n39
  n17 --> n40
  n17 --> n41
  n18 --> n42
  n19 --> n16
  n19 --> n21
  n21 --> n38
  n22 --> n21
  n23 --> n43
  n25 --> n44
  n28 --> n45
  n28 --> n46
  n28 --> n47
  n31 --> n48
  n31 --> n27
  n33 --> n49
  n33 --> n50
  n33 --> n46
  n33 --> n51
  n34 --> n45
  n34 --> n46
  n35 --> n52
  n35 --> n53
  n35 --> n54
  n35 --> n55
  n36 --> n56
  n36 --> n57
  n36 --> n16
  n37 --> n56
  n37 --> n57
  n37 --> n16
  n41 --> n58
  n41 --> n21
  n42 --> n59
  n42 --> n60
  n43 --> n61
  n43 --> n62
  n43 --> n21
  n44 --> n63
  n45 --> n64
  n45 --> n65
  n45 --> n66
  n45 --> n67
  n45 --> n63
  n47 --> n68
  n48 --> n69
  n49 --> n70
  n49 --> n71
  n52 --> n72
  n53 --> n73
  n54 --> n74
  n55 --> n75
  n56 --> n76
  n57 --> n77
  n57 --> n78
  n57 --> n16
  n57 --> n21
  n60 --> n22
  n62 --> n78
  n62 --> n15
  n64 --> n63
  n64 --> n79
  n75 --> n16
  n75 --> n21
  n79 --> n16
  n79 --> n21
  t0["+1 more"]:::faint
  n70 -.- t0
  t1["+6 more"]:::faint
  n71 -.- t1
  t2["+1 more"]:::faint
  n72 -.- t2
  t3["+1 more"]:::faint
  n73 -.- t3
  t4["+1 more"]:::faint
  n74 -.- t4
  t5["+2 more"]:::faint
  n79 -.- t5
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/montreal/page.tsx::MontrealPage`

80 functions, 116 calls, 15 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/montreal/page.tsx"]
    n0["MontrealPage<br/><small>app/montreal/page.tsx:23</small>"]
    n1["MontrealPage.chip<br/><small>app/montreal/page.tsx:34</small>"]
    n2["MontrealPage.href<br/><small>app/montreal/page.tsx:33</small>"]
    n3["Section<br/><small>app/montreal/page.tsx:71</small>"]
    n4["inWindow<br/><small>app/montreal/page.tsx:17</small>"]
  end
  subgraph g1["components/events/EventCalendar.tsx"]
    n5["EventCalendar<br/><small>components/events/EventCalendar.tsx:24</small>"]
    n16["List<br/><small>components/events/EventCalendar.tsx:11</small>"]
    n17["plural<br/><small>components/events/EventCalendar.tsx:9</small>"]
    n18["time<br/><small>components/events/EventCalendar.tsx:8</small>"]
  end
  subgraph g2["components/layout/MartletNav.tsx"]
    n6["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g3["lib/meetup-calendar.ts"]
    n7["feedLayout<br/><small>lib/meetup-calendar.ts:8</small>"]
    n27["addDays<br/><small>lib/meetup-calendar.ts:20</small>"]
    n40["monthOf<br/><small>lib/meetup-calendar.ts:26</small>"]
    n41["monthWeeks<br/><small>lib/meetup-calendar.ts:34</small>"]
    n59["fromKey<br/><small>lib/meetup-calendar.ts:18</small>"]
    n60["toKey<br/><small>lib/meetup-calendar.ts:17</small>"]
    n63["shiftMonth<br/><small>lib/meetup-calendar.ts:28</small>"]
  end
  subgraph g4["lib/montreal-events.ts"]
    n8["eventsByDay<br/><small>lib/montreal-events.ts:149</small>"]
    n9["getMontrealEvents<br/><small>lib/montreal-events.ts:166</small>"]
    n10["montrealDay<br/><small>lib/montreal-events.ts:125</small>"]
    n12["isOngoing<br/><small>lib/montreal-events.ts:133</small>"]
    n13["startDay<br/><small>lib/montreal-events.ts:130</small>"]
    n28["cityEventsUrl<br/><small>lib/montreal-events.ts:68</small>"]
    n29["getMontrealEvents.get<br/><small>lib/montreal-events.ts:168</small>"]
    n30["sortEvents<br/><small>lib/montreal-events.ts:136</small>"]
    n31["ticketmasterUrl<br/><small>lib/montreal-events.ts:97</small>"]
    n33["isDay<br/><small>lib/montreal-events.ts:51</small>"]
  end
  subgraph g5["components/events/EventCard.tsx"]
    n11["EventCard<br/><small>components/events/EventCard.tsx:18</small>"]
    n32["eventWhen<br/><small>components/events/EventCard.tsx:9</small>"]
    n61["day<br/><small>components/events/EventCard.tsx:5</small>"]
    n62["time<br/><small>components/events/EventCard.tsx:6</small>"]
  end
  subgraph g6["components/calendar/CalendarGrid.tsx"]
    n14["CalendarGrid<br/><small>components/calendar/CalendarGrid.tsx:18</small>"]
    n15["EmptyDay<br/><small>components/calendar/CalendarGrid.tsx:125</small>"]
    n34["CalendarGrid.goToMonth<br/><small>components/calendar/CalendarGrid.tsx:39</small>"]
    n35["CalendarGrid.inRange<br/><small>components/calendar/CalendarGrid.tsx:27</small>"]
    n36["CalendarGrid.select<br/><small>components/calendar/CalendarGrid.tsx:29</small>"]
    n37["firstOf<br/><small>components/calendar/CalendarGrid.tsx:14</small>"]
    n38["formatDay<br/><small>components/calendar/CalendarGrid.tsx:12</small>"]
    n39["monthIndex<br/><small>components/calendar/CalendarGrid.tsx:13</small>"]
    n64["atNoon<br/><small>components/calendar/CalendarGrid.tsx:11</small>"]
  end
  subgraph g7["components/auth/AuthStatus.tsx"]
    n19["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g8["components/layout/AccountMenu.tsx"]
    n20["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n44["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g9["components/layout/MartletNavLinks.tsx"]
    n21["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n47["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n48["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g10["components/layout/ThemeSwitch.tsx"]
    n22["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g11["components/notifications/NotificationBell.tsx"]
    n23["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g12["lib/board.ts"]
    n24["isModerator<br/><small>lib/board.ts:163</small>"]
    n56["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g13["lib/supabase/auth.ts"]
    n25["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g14["lib/supabase/env.ts"]
    n26["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n57["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g15["components/auth/SignOutButton.tsx"]
    n42["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g16["components/achievements/useEarned.ts"]
    n43["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n65["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g17["components/layout/useMenu.ts"]
    n45["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g18["lib/useColorMode.ts"]
    n46["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n50["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n51["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n52["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n67["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n68["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n72["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
  end
  subgraph g19["components/layout/MoreNavItem.tsx"]
    n49["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n69["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
  end
  subgraph g20["components/meetups/PhotoPurge.tsx"]
    n53["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g21["lib/notifications.ts"]
    n54["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n55["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n77["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n78["notificationClient<br/><small>lib/notifications.ts:31</small>"]
  end
  subgraph g22["lib/supabase/server.ts"]
    n58["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g23["components/achievements/earn.ts"]
    n66["earn<br/><small>components/achievements/earn.ts:45</small>"]
  end
  subgraph g24["lib/custom-theme.ts"]
    n70["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n71["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
  end
  subgraph g25["app/creators/actions.ts"]
    n73["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g26["app/marketplace/actions.ts"]
    n74["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g27["app/meetups/[id]/photo-actions.ts"]
    n75["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g28["components/trends/actions.ts"]
    n76["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g29["lib/achievement-catalog.ts"]
    n79["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n0 --> n9
  n0 --> n10
  n3 --> n11
  n4 --> n12
  n4 --> n10
  n4 --> n13
  n5 --> n14
  n5 --> n15
  n5 --> n16
  n5 --> n17
  n5 --> n18
  n5 --> n11
  n6 --> n19
  n6 --> n20
  n6 --> n21
  n6 --> n22
  n6 --> n23
  n6 --> n24
  n6 --> n25
  n6 --> n26
  n8 --> n27
  n8 --> n13
  n9 --> n28
  n9 --> n29
  n9 --> n10
  n9 --> n30
  n9 --> n31
  n11 --> n32
  n12 --> n13
  n13 --> n33
  n13 --> n10
  n14 --> n34
  n14 --> n35
  n14 --> n36
  n14 --> n37
  n14 --> n38
  n14 --> n39
  n14 --> n40
  n14 --> n41
  n15 --> n38
  n16 --> n11
  n19 --> n42
  n19 --> n26
  n20 --> n43
  n20 --> n44
  n20 --> n45
  n20 --> n46
  n21 --> n47
  n21 --> n48
  n21 --> n49
  n22 --> n50
  n22 --> n51
  n22 --> n46
  n22 --> n52
  n23 --> n53
  n23 --> n54
  n23 --> n55
  n23 --> n26
  n24 --> n56
  n25 --> n57
  n25 --> n58
  n26 --> n57
  n27 --> n59
  n27 --> n60
  n28 --> n33
  n30 --> n12
  n30 --> n13
  n32 --> n61
  n32 --> n62
  n32 --> n12
  n32 --> n13
  n34 --> n37
  n34 --> n39
  n34 --> n63
  n36 --> n35
  n36 --> n40
  n38 --> n64
  n41 --> n27
  n41 --> n60
  n43 --> n65
  n46 --> n66
  n46 --> n67
  n46 --> n68
  n49 --> n69
  n49 --> n45
  n51 --> n70
  n51 --> n71
  n51 --> n67
  n51 --> n72
  n52 --> n66
  n52 --> n67
  n53 --> n73
  n53 --> n74
  n53 --> n75
  n53 --> n76
  n54 --> n77
  n54 --> n78
  n54 --> n26
  n55 --> n77
  n55 --> n78
  n55 --> n26
  n56 --> n26
  n56 --> n58
  n58 --> n57
  n65 --> n79
  n66 --> n79
  n78 --> n26
  n78 --> n58
  t0["+4 more"]:::faint
  n66 -.- t0
  t1["+1 more"]:::faint
  n68 -.- t1
  t2["+1 more"]:::faint
  n69 -.- t2
  t3["+2 more"]:::faint
  n70 -.- t3
  t4["+1 more"]:::faint
  n73 -.- t4
  t5["+1 more"]:::faint
  n74 -.- t5
  t6["+1 more"]:::faint
  n75 -.- t6
  t7["+1 more"]:::faint
  n76 -.- t7
  t8["+1 more"]:::faint
  n77 -.- t8
  t9["+2 more"]:::faint
  n78 -.- t9
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/news/page.tsx::NewsPage`

78 functions, 116 calls, 8 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/news/page.tsx"]
    n0["NewsPage<br/><small>app/news/page.tsx:9</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n1["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["components/news/NewsList.tsx"]
    n2["NewsList<br/><small>components/news/NewsList.tsx:7</small>"]
    n12["date<br/><small>components/news/NewsList.tsx:4</small>"]
  end
  subgraph g3["lib/mcgill-news.ts"]
    n3["getMcGillNews<br/><small>lib/mcgill-news.ts:89</small>"]
    n13["parseFeed<br/><small>lib/mcgill-news.ts:50</small>"]
    n14["shareImage<br/><small>lib/mcgill-news.ts:76</small>"]
    n32["cdata<br/><small>lib/mcgill-news.ts:26</small>"]
    n33["safeUrl<br/><small>lib/mcgill-news.ts:40</small>"]
    n34["stripHtml<br/><small>lib/mcgill-news.ts:35</small>"]
    n35["tag<br/><small>lib/mcgill-news.ts:30</small>"]
    n50["decode<br/><small>lib/mcgill-news.ts:21</small>"]
  end
  subgraph g4["components/auth/AuthStatus.tsx"]
    n4["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g5["components/layout/AccountMenu.tsx"]
    n5["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n17["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g6["components/layout/MartletNavLinks.tsx"]
    n6["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n20["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n21["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g7["components/layout/ThemeSwitch.tsx"]
    n7["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g8["components/notifications/NotificationBell.tsx"]
    n8["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g9["lib/board.ts"]
    n9["isModerator<br/><small>lib/board.ts:163</small>"]
    n29["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g10["lib/supabase/auth.ts"]
    n10["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n66["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g11["lib/supabase/env.ts"]
    n11["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n30["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g12["components/auth/SignOutButton.tsx"]
    n15["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g13["components/achievements/useEarned.ts"]
    n16["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n36["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g14["components/layout/useMenu.ts"]
    n18["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g15["lib/useColorMode.ts"]
    n19["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n23["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n24["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n25["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n38["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n39["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n43["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n56["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g16["components/layout/MoreNavItem.tsx"]
    n22["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n40["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n57["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g17["components/meetups/PhotoPurge.tsx"]
    n26["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g18["lib/notifications.ts"]
    n27["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n28["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n48["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n49["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n64["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g19["lib/supabase/server.ts"]
    n31["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g20["components/achievements/earn.ts"]
    n37["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n53["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n54["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n55["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g21["lib/custom-theme.ts"]
    n41["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n42["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n58["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n59["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n69["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n70["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n71["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n72["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n73["mix<br/><small>lib/custom-theme.ts:40</small>"]
    n74["shiftLightness<br/><small>lib/custom-theme.ts:68</small>"]
  end
  subgraph g22["app/creators/actions.ts"]
    n44["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g23["app/marketplace/actions.ts"]
    n45["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g24["app/meetups/[id]/photo-actions.ts"]
    n46["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g25["components/trends/actions.ts"]
    n47["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g26["lib/achievement-catalog.ts"]
    n51["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g27["app/achievements/actions.ts"]
    n52["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g28["lib/creators.ts"]
    n60["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
    n75["session<br/><small>lib/creators.ts:49</small>"]
  end
  subgraph g29["lib/marketplace.ts"]
    n61["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
    n76["session<br/><small>lib/marketplace.ts:40</small>"]
  end
  subgraph g30["lib/meetup-photos.ts"]
    n62["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
    n77["session<br/><small>lib/meetup-photos.ts:28</small>"]
  end
  subgraph g31["lib/trends.ts"]
    n63["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g32["lib/meetups.ts"]
    n65["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g33["lib/achievements.ts"]
    n67["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g34["lib/contrast.ts"]
    n68["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n1 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n1 --> n11
  n2 --> n12
  n3 --> n13
  n3 --> n14
  n4 --> n15
  n4 --> n11
  n5 --> n16
  n5 --> n17
  n5 --> n18
  n5 --> n19
  n6 --> n20
  n6 --> n21
  n6 --> n22
  n7 --> n23
  n7 --> n24
  n7 --> n19
  n7 --> n25
  n8 --> n26
  n8 --> n27
  n8 --> n28
  n8 --> n11
  n9 --> n29
  n10 --> n30
  n10 --> n31
  n11 --> n30
  n13 --> n32
  n13 --> n33
  n13 --> n34
  n13 --> n35
  n14 --> n33
  n16 --> n36
  n19 --> n37
  n19 --> n38
  n19 --> n39
  n22 --> n40
  n22 --> n18
  n24 --> n41
  n24 --> n42
  n24 --> n38
  n24 --> n43
  n25 --> n37
  n25 --> n38
  n26 --> n44
  n26 --> n45
  n26 --> n46
  n26 --> n47
  n27 --> n48
  n27 --> n49
  n27 --> n11
  n28 --> n48
  n28 --> n49
  n28 --> n11
  n29 --> n11
  n29 --> n31
  n31 --> n30
  n33 --> n50
  n34 --> n50
  n35 --> n32
  n36 --> n51
  n37 --> n52
  n37 --> n53
  n37 --> n54
  n37 --> n55
  n37 --> n51
  n39 --> n56
  n40 --> n57
  n41 --> n58
  n41 --> n59
  n44 --> n60
  n45 --> n61
  n46 --> n62
  n47 --> n63
  n48 --> n64
  n49 --> n65
  n49 --> n66
  n49 --> n11
  n49 --> n31
  n52 --> n51
  n52 --> n67
  n58 --> n68
  n59 --> n69
  n59 --> n70
  n59 --> n71
  n59 --> n72
  n59 --> n73
  n59 --> n74
  n60 --> n75
  n61 --> n76
  n62 --> n77
  n63 --> n11
  n63 --> n31
  n67 --> n11
  n67 --> n31
  n69 --> n68
  n69 --> n72
  n69 --> n74
  n70 --> n73
  n71 --> n72
  n71 --> n73
  n72 --> n74
  n75 --> n11
  n75 --> n31
  n76 --> n11
  n76 --> n31
  n77 --> n11
  n77 --> n31
  t0["+2 more"]:::faint
  n67 -.- t0
  t1["+1 more"]:::faint
  n68 -.- t1
  t2["+1 more"]:::faint
  n72 -.- t2
  t3["+2 more"]:::faint
  n73 -.- t3
  t4["+2 more"]:::faint
  n74 -.- t4
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/notifications/page.tsx::NotificationsPage`

71 functions, 112 calls, 8 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/notifications/page.tsx"]
    n0["NotificationsPage<br/><small>app/notifications/page.tsx:71</small>"]
    n1["NotificationRow<br/><small>app/notifications/page.tsx:42</small>"]
    n6["timeAgo<br/><small>app/notifications/page.tsx:32</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n2["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["lib/notifications.ts"]
    n3["listNotifications<br/><small>lib/notifications.ts:54</small>"]
    n13["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n14["diagnostic<br/><small>lib/notifications.ts:41</small>"]
    n15["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n30["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n31["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
  end
  subgraph g3["lib/supabase/auth.ts"]
    n4["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n34["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g4["lib/supabase/env.ts"]
    n5["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n16["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g5["components/auth/AuthStatus.tsx"]
    n7["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g6["components/layout/AccountMenu.tsx"]
    n8["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n20["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g7["components/layout/MartletNavLinks.tsx"]
    n9["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n23["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n24["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g8["components/layout/ThemeSwitch.tsx"]
    n10["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g9["components/notifications/NotificationBell.tsx"]
    n11["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g10["lib/board.ts"]
    n12["isModerator<br/><small>lib/board.ts:163</small>"]
    n32["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g11["lib/supabase/server.ts"]
    n17["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g12["components/auth/SignOutButton.tsx"]
    n18["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g13["components/achievements/useEarned.ts"]
    n19["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n35["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g14["components/layout/useMenu.ts"]
    n21["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g15["lib/useColorMode.ts"]
    n22["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n26["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n27["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n28["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n37["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n38["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n42["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n52["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g16["components/layout/MoreNavItem.tsx"]
    n25["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n39["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n53["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g17["components/meetups/PhotoPurge.tsx"]
    n29["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g18["lib/meetups.ts"]
    n33["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g19["components/achievements/earn.ts"]
    n36["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n49["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n50["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n51["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g20["lib/custom-theme.ts"]
    n40["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n41["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n54["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n55["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n62["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n63["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n64["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n65["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n66["mix<br/><small>lib/custom-theme.ts:40</small>"]
    n67["shiftLightness<br/><small>lib/custom-theme.ts:68</small>"]
  end
  subgraph g21["app/creators/actions.ts"]
    n43["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g22["app/marketplace/actions.ts"]
    n44["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g23["app/meetups/[id]/photo-actions.ts"]
    n45["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g24["components/trends/actions.ts"]
    n46["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g25["lib/achievement-catalog.ts"]
    n47["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g26["app/achievements/actions.ts"]
    n48["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g27["lib/creators.ts"]
    n56["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
    n68["session<br/><small>lib/creators.ts:49</small>"]
  end
  subgraph g28["lib/marketplace.ts"]
    n57["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
    n69["session<br/><small>lib/marketplace.ts:40</small>"]
  end
  subgraph g29["lib/meetup-photos.ts"]
    n58["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
    n70["session<br/><small>lib/meetup-photos.ts:28</small>"]
  end
  subgraph g30["lib/trends.ts"]
    n59["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g31["lib/achievements.ts"]
    n60["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g32["lib/contrast.ts"]
    n61["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n1 --> n6
  n2 --> n7
  n2 --> n8
  n2 --> n9
  n2 --> n10
  n2 --> n11
  n2 --> n12
  n2 --> n4
  n2 --> n5
  n3 --> n13
  n3 --> n14
  n3 --> n15
  n3 --> n5
  n4 --> n16
  n4 --> n17
  n5 --> n16
  n7 --> n18
  n7 --> n5
  n8 --> n19
  n8 --> n20
  n8 --> n21
  n8 --> n22
  n9 --> n23
  n9 --> n24
  n9 --> n25
  n10 --> n26
  n10 --> n27
  n10 --> n22
  n10 --> n28
  n11 --> n29
  n11 --> n30
  n11 --> n31
  n11 --> n5
  n12 --> n32
  n13 --> n14
  n15 --> n33
  n15 --> n34
  n15 --> n5
  n15 --> n17
  n17 --> n16
  n19 --> n35
  n22 --> n36
  n22 --> n37
  n22 --> n38
  n25 --> n39
  n25 --> n21
  n27 --> n40
  n27 --> n41
  n27 --> n37
  n27 --> n42
  n28 --> n36
  n28 --> n37
  n29 --> n43
  n29 --> n44
  n29 --> n45
  n29 --> n46
  n30 --> n13
  n30 --> n15
  n30 --> n5
  n31 --> n13
  n31 --> n15
  n31 --> n5
  n32 --> n5
  n32 --> n17
  n35 --> n47
  n36 --> n48
  n36 --> n49
  n36 --> n50
  n36 --> n51
  n36 --> n47
  n38 --> n52
  n39 --> n53
  n40 --> n54
  n40 --> n55
  n43 --> n56
  n44 --> n57
  n45 --> n58
  n46 --> n59
  n48 --> n47
  n48 --> n60
  n54 --> n61
  n55 --> n62
  n55 --> n63
  n55 --> n64
  n55 --> n65
  n55 --> n66
  n55 --> n67
  n56 --> n68
  n57 --> n69
  n58 --> n70
  n59 --> n5
  n59 --> n17
  n60 --> n5
  n60 --> n17
  n62 --> n61
  n62 --> n65
  n62 --> n67
  n63 --> n66
  n64 --> n65
  n64 --> n66
  n65 --> n67
  n68 --> n5
  n68 --> n17
  n69 --> n5
  n69 --> n17
  n70 --> n5
  n70 --> n17
  t0["+2 more"]:::faint
  n60 -.- t0
  t1["+1 more"]:::faint
  n61 -.- t1
  t2["+1 more"]:::faint
  n65 -.- t2
  t3["+2 more"]:::faint
  n66 -.- t3
  t4["+2 more"]:::faint
  n67 -.- t4
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/page.tsx::Home`

1 functions, 0 calls

```mermaid
flowchart LR
  subgraph g0["app/page.tsx"]
    n0["Home<br/><small>app/page.tsx:2</small>"]
  end
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/places/[id]/page.tsx::PlacePage`

80 functions, 106 calls, 29 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/places/[id]/page.tsx"]
    n0["PlacePage<br/><small>app/places/[id]/page.tsx:25</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n1["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["components/map/MeetupLocationMap.tsx"]
    n2["MeetupLocationMap<br/><small>components/map/MeetupLocationMap.tsx:32</small>"]
    n18["MapLibreLocationMap<br/><small>components/map/MeetupLocationMap.tsx:36</small>"]
    n46["MapLibreLocationMap.stopOrbit<br/><small>components/map/MeetupLocationMap.tsx:112</small>"]
  end
  subgraph g3["components/moderation/LocationEditor.tsx"]
    n3["LocationEditor<br/><small>components/moderation/LocationEditor.tsx:25</small>"]
  end
  subgraph g4["components/pixel/PixelSprite.tsx"]
    n4["PixelSprite<br/><small>components/pixel/PixelSprite.tsx:4</small>"]
  end
  subgraph g5["components/places/FavoriteButton.tsx"]
    n5["FavoriteButton<br/><small>components/places/FavoriteButton.tsx:7</small>"]
  end
  subgraph g6["components/transit/NearestMetro.tsx"]
    n6["NearestMetro<br/><small>components/transit/NearestMetro.tsx:9</small>"]
  end
  subgraph g7["lib/board.ts"]
    n7["isModerator<br/><small>lib/board.ts:163</small>"]
    n23["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g8["lib/pixel/pins.ts"]
    n8["placePinSprite<br/><small>lib/pixel/pins.ts:53</small>"]
    n24["pin<br/><small>lib/pixel/pins.ts:46</small>"]
  end
  subgraph g9["lib/places.ts"]
    n9["getPlace<br/><small>lib/places.ts:58</small>"]
    n26["client<br/><small>lib/places.ts:35</small>"]
    n58["setFavorite<br/><small>lib/places.ts:69</small>"]
  end
  subgraph g10["lib/supabase/auth.ts"]
    n10["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g11["lib/supabase/env.ts"]
    n11["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n27["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g12["components/auth/AuthStatus.tsx"]
    n12["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g13["components/layout/AccountMenu.tsx"]
    n13["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n31["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g14["components/layout/MartletNavLinks.tsx"]
    n14["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n34["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n35["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g15["components/layout/ThemeSwitch.tsx"]
    n15["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g16["components/notifications/NotificationBell.tsx"]
    n16["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g17["components/map/GoogleLocationMap.tsx"]
    n17["GoogleLocationMap<br/><small>components/map/GoogleLocationMap.tsx:9</small>"]
    n43["GoogleLocationMap.stop<br/><small>components/map/GoogleLocationMap.tsx:94</small>"]
  end
  subgraph g18["components/map/map-config.ts"]
    n19["createCampusMap<br/><small>components/map/map-config.ts:23</small>"]
  end
  subgraph g19["app/places/actions.ts"]
    n20["favoriteAction<br/><small>app/places/actions.ts:11</small>"]
    n57["friendly<br/><small>app/places/actions.ts:8</small>"]
  end
  subgraph g20["components/transit/NearestMetroStatus.tsx"]
    n21["NearestMetroStatus<br/><small>components/transit/NearestMetroStatus.tsx:7</small>"]
  end
  subgraph g21["lib/transit.ts"]
    n22["nearestStation<br/><small>lib/transit.ts:23</small>"]
    n61["distanceMetres<br/><small>lib/transit.ts:14</small>"]
  end
  subgraph g22["lib/place-kinds.ts"]
    n25["isPlaceKind<br/><small>lib/place-kinds.ts:14</small>"]
  end
  subgraph g23["lib/supabase/server.ts"]
    n28["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g24["components/auth/SignOutButton.tsx"]
    n29["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g25["components/achievements/useEarned.ts"]
    n30["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n67["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g26["components/layout/useMenu.ts"]
    n32["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g27["lib/useColorMode.ts"]
    n33["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n37["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n38["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n39["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n69["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n70["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n74["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
  end
  subgraph g28["components/layout/MoreNavItem.tsx"]
    n36["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n71["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
  end
  subgraph g29["components/meetups/PhotoPurge.tsx"]
    n40["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g30["lib/notifications.ts"]
    n41["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n42["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n79["databaseError<br/><small>lib/notifications.ts:47</small>"]
  end
  subgraph g31["components/map/ShowMeAndPlaceButton.tsx"]
    n44["ShowMeAndPlaceButton<br/><small>components/map/ShowMeAndPlaceButton.tsx:23</small>"]
  end
  subgraph g32["lib/google-maps.ts"]
    n45["loadGoogleLibrary<br/><small>lib/google-maps.ts:11</small>"]
  end
  subgraph g33["components/map/map-mode.ts"]
    n47["initialMapStyle<br/><small>components/map/map-mode.ts:14</small>"]
    n48["trackMapStyle<br/><small>components/map/map-mode.ts:17</small>"]
    n49["useMapColorMode<br/><small>components/map/map-mode.ts:23</small>"]
  end
  subgraph g34["components/map/mcgill-buildings.ts"]
    n50["showMcgillBuildings<br/><small>components/map/mcgill-buildings.ts:18</small>"]
  end
  subgraph g35["components/map/meetup-3d.ts"]
    n51["addBeacon<br/><small>components/map/meetup-3d.ts:23</small>"]
    n52["removeBeacon<br/><small>components/map/meetup-3d.ts:47</small>"]
    n53["setRotateTilt<br/><small>components/map/meetup-3d.ts:73</small>"]
    n54["startOrbit<br/><small>components/map/meetup-3d.ts:53</small>"]
  end
  subgraph g36["components/map/pixel-markers.ts"]
    n55["meetupMarker<br/><small>components/map/pixel-markers.ts:32</small>"]
    n56["placeMarker<br/><small>components/map/pixel-markers.ts:24</small>"]
  end
  subgraph g37["lib/stm.ts"]
    n59["disruptedLines<br/><small>lib/stm.ts:60</small>"]
    n60["getMetroStatus<br/><small>lib/stm.ts:68</small>"]
  end
  subgraph g38["lib/pixel/palette.ts"]
    n62["shade<br/><small>lib/pixel/palette.ts:53</small>"]
  end
  subgraph g39["lib/pixel/sprite.ts"]
    n63["grid<br/><small>lib/pixel/sprite.ts:11</small>"]
    n64["outlined<br/><small>lib/pixel/sprite.ts:21</small>"]
    n65["overlay<br/><small>lib/pixel/sprite.ts:31</small>"]
    n66["toSprite<br/><small>lib/pixel/sprite.ts:43</small>"]
  end
  subgraph g40["components/achievements/earn.ts"]
    n68["earn<br/><small>components/achievements/earn.ts:45</small>"]
  end
  subgraph g41["lib/custom-theme.ts"]
    n72["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n73["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
  end
  subgraph g42["app/creators/actions.ts"]
    n75["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g43["app/marketplace/actions.ts"]
    n76["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g44["app/meetups/[id]/photo-actions.ts"]
    n77["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g45["components/trends/actions.ts"]
    n78["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n0 --> n9
  n0 --> n10
  n0 --> n11
  n1 --> n12
  n1 --> n13
  n1 --> n14
  n1 --> n15
  n1 --> n16
  n1 --> n7
  n1 --> n10
  n1 --> n11
  n2 --> n17
  n2 --> n18
  n3 --> n19
  n5 --> n20
  n6 --> n21
  n6 --> n22
  n7 --> n23
  n8 --> n24
  n9 --> n25
  n9 --> n26
  n9 --> n11
  n10 --> n27
  n10 --> n28
  n11 --> n27
  n12 --> n29
  n12 --> n11
  n13 --> n30
  n13 --> n31
  n13 --> n32
  n13 --> n33
  n14 --> n34
  n14 --> n35
  n14 --> n36
  n15 --> n37
  n15 --> n38
  n15 --> n33
  n15 --> n39
  n16 --> n40
  n16 --> n41
  n16 --> n42
  n16 --> n11
  n17 --> n43
  n17 --> n44
  n17 --> n45
  n18 --> n46
  n18 --> n44
  n18 --> n47
  n18 --> n48
  n18 --> n49
  n18 --> n50
  n18 --> n51
  n18 --> n52
  n18 --> n53
  n18 --> n54
  n18 --> n55
  n18 --> n56
  n19 --> n47
  n19 --> n48
  n19 --> n50
  n20 --> n57
  n20 --> n58
  n21 --> n59
  n21 --> n60
  n22 --> n61
  n23 --> n11
  n23 --> n28
  n24 --> n62
  n24 --> n63
  n24 --> n64
  n24 --> n65
  n24 --> n66
  n26 --> n28
  n28 --> n27
  n30 --> n67
  n33 --> n68
  n33 --> n69
  n33 --> n70
  n36 --> n71
  n36 --> n32
  n38 --> n72
  n38 --> n73
  n38 --> n69
  n38 --> n74
  n39 --> n68
  n39 --> n69
  n40 --> n75
  n40 --> n76
  n40 --> n77
  n40 --> n78
  n41 --> n79
  n41 --> n11
  n42 --> n79
  n42 --> n11
  n49 --> n37
  n56 --> n8
  n58 --> n26
  n58 --> n11
  t0["+1 more"]:::faint
  n41 -.- t0
  t1["+1 more"]:::faint
  n42 -.- t1
  t2["+1 more"]:::faint
  n44 -.- t2
  t3["+2 more"]:::faint
  n47 -.- t3
  t4["+1 more"]:::faint
  n48 -.- t4
  t5["+1 more"]:::faint
  n49 -.- t5
  t6["+1 more"]:::faint
  n50 -.- t6
  t7["+2 more"]:::faint
  n51 -.- t7
  t8["+2 more"]:::faint
  n55 -.- t8
  t9["+1 more"]:::faint
  n56 -.- t9
  t10["+1 more"]:::faint
  n60 -.- t10
  t11["+1 more"]:::faint
  n67 -.- t11
  t12["+5 more"]:::faint
  n68 -.- t12
  t13["+1 more"]:::faint
  n70 -.- t13
  t14["+1 more"]:::faint
  n71 -.- t14
  t15["+2 more"]:::faint
  n72 -.- t15
  t16["+1 more"]:::faint
  n75 -.- t16
  t17["+1 more"]:::faint
  n76 -.- t17
  t18["+1 more"]:::faint
  n77 -.- t18
  t19["+1 more"]:::faint
  n78 -.- t19
  t20["+1 more"]:::faint
  n79 -.- t20
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/places/page.tsx::PlacesPage`

80 functions, 109 calls, 23 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/places/page.tsx"]
    n0["PlacesPage<br/><small>app/places/page.tsx:16</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n1["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["components/places/PlacesExplorer.tsx"]
    n2["PlacesExplorer<br/><small>components/places/PlacesExplorer.tsx:24</small>"]
    n19["PlacesExplorer.chip<br/><small>components/places/PlacesExplorer.tsx:83</small>"]
    n20["PlacesExplorer.toggle<br/><small>components/places/PlacesExplorer.tsx:74</small>"]
    n21["fold<br/><small>components/places/PlacesExplorer.tsx:19</small>"]
  end
  subgraph g3["components/places/SuggestPlaceForm.tsx"]
    n3["SuggestPlaceForm<br/><small>components/places/SuggestPlaceForm.tsx:15</small>"]
  end
  subgraph g4["lib/places.ts"]
    n4["listMySuggestions<br/><small>lib/places.ts:94</small>"]
    n5["listPlaces<br/><small>lib/places.ts:42</small>"]
    n25["client<br/><small>lib/places.ts:35</small>"]
    n77["setFavorite<br/><small>lib/places.ts:69</small>"]
  end
  subgraph g5["lib/supabase/auth.ts"]
    n6["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g6["lib/supabase/env.ts"]
    n7["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n27["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g7["components/auth/AuthStatus.tsx"]
    n8["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g8["components/layout/AccountMenu.tsx"]
    n9["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n31["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g9["components/layout/MartletNavLinks.tsx"]
    n10["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n34["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n35["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g10["components/layout/ThemeSwitch.tsx"]
    n11["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g11["components/notifications/NotificationBell.tsx"]
    n12["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g12["lib/board.ts"]
    n13["isModerator<br/><small>lib/board.ts:163</small>"]
    n43["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g13["components/map/map-config.ts"]
    n14["createCampusMap<br/><small>components/map/map-config.ts:23</small>"]
  end
  subgraph g14["components/map/map-mode.ts"]
    n15["useMapColorMode<br/><small>components/map/map-mode.ts:23</small>"]
    n44["initialMapStyle<br/><small>components/map/map-mode.ts:14</small>"]
    n45["trackMapStyle<br/><small>components/map/map-mode.ts:17</small>"]
    n69["domMode<br/><small>components/map/map-mode.ts:11</small>"]
  end
  subgraph g15["components/map/pixel-markers.ts"]
    n16["placeMarker<br/><small>components/map/pixel-markers.ts:24</small>"]
    n17["placePopupContent<br/><small>components/map/pixel-markers.ts:37</small>"]
    n48["element<br/><small>components/map/pixel-markers.ts:13</small>"]
  end
  subgraph g16["components/pixel/PixelSprite.tsx"]
    n18["PixelSprite<br/><small>components/pixel/PixelSprite.tsx:4</small>"]
  end
  subgraph g17["lib/pixel/pins.ts"]
    n22["placePinSprite<br/><small>lib/pixel/pins.ts:53</small>"]
    n51["pin<br/><small>lib/pixel/pins.ts:46</small>"]
  end
  subgraph g18["components/game/drift/engine.ts"]
    n23["DriftEngine.reset<br/><small>components/game/drift/engine.ts:26</small>"]
    n52["DriftEngine.release<br/><small>components/game/drift/engine.ts:43</small>"]
  end
  subgraph g19["lib/place-kinds.ts"]
    n24["inPlaceBounds<br/><small>lib/place-kinds.ts:18</small>"]
    n26["isPlaceKind<br/><small>lib/place-kinds.ts:14</small>"]
  end
  subgraph g20["lib/supabase/server.ts"]
    n28["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g21["components/auth/SignOutButton.tsx"]
    n29["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g22["components/achievements/useEarned.ts"]
    n30["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n55["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g23["components/layout/useMenu.ts"]
    n32["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g24["lib/useColorMode.ts"]
    n33["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n37["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n38["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n39["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n57["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n58["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n62["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
  end
  subgraph g25["components/layout/MoreNavItem.tsx"]
    n36["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n59["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
  end
  subgraph g26["components/meetups/PhotoPurge.tsx"]
    n40["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g27["lib/notifications.ts"]
    n41["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n42["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n67["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n68["notificationClient<br/><small>lib/notifications.ts:31</small>"]
  end
  subgraph g28["components/map/mcgill-buildings.ts"]
    n46["showMcgillBuildings<br/><small>components/map/mcgill-buildings.ts:18</small>"]
    n71["showMcgillBuildings.add<br/><small>components/map/mcgill-buildings.ts:19</small>"]
  end
  subgraph g29["components/map/map-style.ts"]
    n47["styleForMode<br/><small>components/map/map-style.ts:18</small>"]
  end
  subgraph g30["components/map/popup-content.ts"]
    n49["buildPopup<br/><small>components/map/popup-content.ts:24</small>"]
    n75["buildPopup.el<br/><small>components/map/popup-content.ts:25</small>"]
  end
  subgraph g31["app/places/actions.ts"]
    n50["favoriteAction<br/><small>app/places/actions.ts:11</small>"]
    n76["friendly<br/><small>app/places/actions.ts:8</small>"]
  end
  subgraph g32["lib/drift.ts"]
    n53["newScore<br/><small>lib/drift.ts:76</small>"]
    n54["startingCar<br/><small>lib/drift.ts:146</small>"]
  end
  subgraph g33["components/achievements/earn.ts"]
    n56["earn<br/><small>components/achievements/earn.ts:45</small>"]
  end
  subgraph g34["lib/custom-theme.ts"]
    n60["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n61["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
  end
  subgraph g35["app/creators/actions.ts"]
    n63["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g36["app/marketplace/actions.ts"]
    n64["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g37["app/meetups/[id]/photo-actions.ts"]
    n65["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g38["components/trends/actions.ts"]
    n66["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g39["components/map/dark-buildings.ts"]
    n70["enhanceDarkBuildings<br/><small>components/map/dark-buildings.ts:10</small>"]
  end
  subgraph g40["lib/pixel/sprite.ts"]
    n72["spriteSvg<br/><small>lib/pixel/sprite.ts:63</small>"]
    n79["grid<br/><small>lib/pixel/sprite.ts:11</small>"]
  end
  subgraph g41["components/map/popup-bird.ts"]
    n73["birdColor<br/><small>components/map/popup-bird.ts:22</small>"]
    n74["birdIcon<br/><small>components/map/popup-bird.ts:93</small>"]
  end
  subgraph g42["lib/pixel/palette.ts"]
    n78["shade<br/><small>lib/pixel/palette.ts:53</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n1 --> n11
  n1 --> n12
  n1 --> n13
  n1 --> n6
  n1 --> n7
  n2 --> n14
  n2 --> n15
  n2 --> n16
  n2 --> n17
  n2 --> n18
  n2 --> n19
  n2 --> n20
  n2 --> n21
  n2 --> n22
  n3 -.->|?| n23
  n3 --> n14
  n3 --> n16
  n3 --> n24
  n4 --> n25
  n4 --> n7
  n5 --> n26
  n5 --> n25
  n5 --> n7
  n6 --> n27
  n6 --> n28
  n7 --> n27
  n8 --> n29
  n8 --> n7
  n9 --> n30
  n9 --> n31
  n9 --> n32
  n9 --> n33
  n10 --> n34
  n10 --> n35
  n10 --> n36
  n11 --> n37
  n11 --> n38
  n11 --> n33
  n11 --> n39
  n12 --> n40
  n12 --> n41
  n12 --> n42
  n12 --> n7
  n13 --> n43
  n14 --> n44
  n14 --> n45
  n14 --> n46
  n15 --> n47
  n15 --> n37
  n16 --> n48
  n16 --> n22
  n17 --> n49
  n20 --> n50
  n22 --> n51
  n23 --> n52
  n23 --> n53
  n23 --> n54
  n25 --> n28
  n28 --> n27
  n30 --> n55
  n33 --> n56
  n33 --> n57
  n33 --> n58
  n36 --> n59
  n36 --> n32
  n38 --> n60
  n38 --> n61
  n38 --> n57
  n38 --> n62
  n39 --> n56
  n39 --> n57
  n40 --> n63
  n40 --> n64
  n40 --> n65
  n40 --> n66
  n41 --> n67
  n41 --> n68
  n41 --> n7
  n42 --> n67
  n42 --> n68
  n42 --> n7
  n43 --> n7
  n43 --> n28
  n44 --> n69
  n44 --> n47
  n45 --> n70
  n46 --> n71
  n48 --> n72
  n49 --> n73
  n49 --> n74
  n49 --> n75
  n50 --> n76
  n50 --> n77
  n51 --> n78
  n51 --> n79
  n68 --> n7
  n68 --> n28
  n77 --> n25
  n77 --> n7
  t0["+3 more"]:::faint
  n51 -.- t0
  t1["+1 more"]:::faint
  n55 -.- t1
  t2["+5 more"]:::faint
  n56 -.- t2
  t3["+1 more"]:::faint
  n58 -.- t3
  t4["+1 more"]:::faint
  n59 -.- t4
  t5["+2 more"]:::faint
  n60 -.- t5
  t6["+1 more"]:::faint
  n63 -.- t6
  t7["+1 more"]:::faint
  n64 -.- t7
  t8["+1 more"]:::faint
  n65 -.- t8
  t9["+1 more"]:::faint
  n66 -.- t9
  t10["+1 more"]:::faint
  n67 -.- t10
  t11["+2 more"]:::faint
  n68 -.- t11
  t12["+3 more"]:::faint
  n74 -.- t12
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/play/blackjack/layout.tsx::BlackjackLayout`

22 functions, 29 calls

```mermaid
flowchart LR
  subgraph g0["app/play/blackjack/layout.tsx"]
    n0["BlackjackLayout<br/><small>app/play/blackjack/layout.tsx:4</small>"]
  end
  subgraph g1["components/blackjack/TableChat.tsx"]
    n1["TableChatDock<br/><small>components/blackjack/TableChat.tsx:58</small>"]
    n3["TableChatDock.setOpen<br/><small>components/blackjack/TableChat.tsx:71</small>"]
    n4["setChatEnabled<br/><small>components/blackjack/TableChat.tsx:28</small>"]
    n5["time<br/><small>components/blackjack/TableChat.tsx:49</small>"]
    n6["useChatEnabled<br/><small>components/blackjack/TableChat.tsx:25</small>"]
  end
  subgraph g2["app/play/blackjack/chat-actions.ts"]
    n2["tableChatAction<br/><small>app/play/blackjack/chat-actions.ts:8</small>"]
  end
  subgraph g3["components/board/BoardControls.tsx"]
    n7["ReportButton<br/><small>components/board/BoardControls.tsx:38</small>"]
  end
  subgraph g4["lib/supabase/client.ts"]
    n8["createClient<br/><small>lib/supabase/client.ts:4</small>"]
  end
  subgraph g5["lib/blackjack-tables.ts"]
    n9["getTableChat<br/><small>lib/blackjack-tables.ts:59</small>"]
  end
  subgraph g6["app/board/actions.ts"]
    n10["blockAction<br/><small>app/board/actions.ts:98</small>"]
    n11["reportAction<br/><small>app/board/actions.ts:86</small>"]
    n15["friendly<br/><small>app/board/actions.ts:17</small>"]
  end
  subgraph g7["lib/supabase/env.ts"]
    n12["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
    n13["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
  end
  subgraph g8["lib/supabase/server.ts"]
    n14["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g9["lib/blocks.ts"]
    n16["blockAuthor<br/><small>lib/blocks.ts:13</small>"]
  end
  subgraph g10["lib/board.ts"]
    n17["reportContent<br/><small>lib/board.ts:155</small>"]
    n19["rpcError<br/><small>lib/board.ts:105</small>"]
  end
  subgraph g11["lib/supabase/auth.ts"]
    n18["requireUser<br/><small>lib/supabase/auth.ts:43</small>"]
    n20["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
    n21["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  n0 --> n1
  n1 --> n2
  n1 --> n3
  n1 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n2 --> n9
  n7 --> n10
  n7 --> n11
  n8 --> n12
  n9 --> n13
  n9 --> n14
  n10 --> n15
  n10 --> n16
  n11 --> n15
  n11 --> n17
  n13 --> n12
  n14 --> n12
  n16 --> n18
  n16 --> n14
  n17 --> n19
  n17 --> n18
  n17 --> n14
  n18 --> n20
  n18 --> n21
  n21 --> n12
  n21 --> n14
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/play/blackjack/page.tsx::BlackjackPage`

80 functions, 110 calls, 26 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/play/blackjack/page.tsx"]
    n0["BlackjackPage<br/><small>app/play/blackjack/page.tsx:11</small>"]
  end
  subgraph g1["components/blackjack/BlackjackTable.tsx"]
    n1["BlackjackTable<br/><small>components/blackjack/BlackjackTable.tsx:81</small>"]
    n6["AnimatedNumber<br/><small>components/blackjack/BlackjackTable.tsx:31</small>"]
    n7["BlackjackTable.play<br/><small>components/blackjack/BlackjackTable.tsx:178</small>"]
    n8["fullyShown<br/><small>components/blackjack/BlackjackTable.tsx:21</small>"]
    n29["BlackjackTable.call<br/><small>components/blackjack/BlackjackTable.tsx:153</small>"]
    n30["BlackjackTable.practicePlay<br/><small>components/blackjack/BlackjackTable.tsx:167</small>"]
    n58["BlackjackTable.animate<br/><small>components/blackjack/BlackjackTable.tsx:97</small>"]
  end
  subgraph g2["components/layout/MartletNav.tsx"]
    n2["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g3["lib/blackjack.ts"]
    n3["getBlackjackTable<br/><small>lib/blackjack.ts:14</small>"]
    n4["isBlackjackPreview<br/><small>lib/blackjack.ts:11</small>"]
    n57["playHand<br/><small>lib/blackjack.ts:41</small>"]
  end
  subgraph g4["components/achievements/earn.ts"]
    n5["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n24["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n25["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n26["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g5["components/blackjack/CardCount.tsx"]
    n9["CardCount<br/><small>components/blackjack/CardCount.tsx:27</small>"]
    n31["setPref<br/><small>components/blackjack/CardCount.tsx:19</small>"]
    n32["signed<br/><small>components/blackjack/CardCount.tsx:24</small>"]
  end
  subgraph g6["components/blackjack/PixelTable.tsx"]
    n10["PixelChip<br/><small>components/blackjack/PixelTable.tsx:15</small>"]
    n11["PixelCoin<br/><small>components/blackjack/PixelTable.tsx:10</small>"]
  end
  subgraph g7["components/blackjack/PlayingCard.tsx"]
    n12["PlayingCard<br/><small>components/blackjack/PlayingCard.tsx:16</small>"]
  end
  subgraph g8["lib/blackjack-engine.ts"]
    n13["handValue<br/><small>lib/blackjack-engine.ts:49</small>"]
    n33["liveCount<br/><small>lib/blackjack-engine.ts:104</small>"]
    n37["cardInfo<br/><small>lib/blackjack-engine.ts:43</small>"]
    n56["isAction<br/><small>lib/blackjack-engine.ts:11</small>"]
    n59["practiceAction<br/><small>lib/blackjack-engine.ts:169</small>"]
    n60["practiceView<br/><small>lib/blackjack-engine.ts:190</small>"]
    n61["hiLoSum<br/><small>lib/blackjack-engine.ts:96</small>"]
  end
  subgraph g9["components/auth/AuthStatus.tsx"]
    n14["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g10["components/layout/AccountMenu.tsx"]
    n15["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n40["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g11["components/layout/MartletNavLinks.tsx"]
    n16["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n43["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n44["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g12["components/layout/ThemeSwitch.tsx"]
    n17["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g13["components/notifications/NotificationBell.tsx"]
    n18["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g14["lib/board.ts"]
    n19["isModerator<br/><small>lib/board.ts:163</small>"]
    n52["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g15["lib/supabase/auth.ts"]
    n20["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g16["lib/supabase/env.ts"]
    n21["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n53["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g17["lib/supabase/server.ts"]
    n22["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g18["app/achievements/actions.ts"]
    n23["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g19["lib/achievement-catalog.ts"]
    n27["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g20["app/play/blackjack/actions.ts"]
    n28["handAction<br/><small>app/play/blackjack/actions.ts:22</small>"]
    n55["friendly<br/><small>app/play/blackjack/actions.ts:10</small>"]
  end
  subgraph g21["components/blackjack/pixel-cards.ts"]
    n34["chipSprite<br/><small>components/blackjack/pixel-cards.ts:108</small>"]
    n36["cardFace<br/><small>components/blackjack/pixel-cards.ts:55</small>"]
    n64["cardBase<br/><small>components/blackjack/pixel-cards.ts:37</small>"]
    n65["ink<br/><small>components/blackjack/pixel-cards.ts:33</small>"]
    n66["rotate180<br/><small>components/blackjack/pixel-cards.ts:34</small>"]
  end
  subgraph g22["components/pixel/PixelSprite.tsx"]
    n35["PixelSprite<br/><small>components/pixel/PixelSprite.tsx:4</small>"]
  end
  subgraph g23["components/auth/SignOutButton.tsx"]
    n38["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g24["components/achievements/useEarned.ts"]
    n39["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n69["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g25["components/layout/useMenu.ts"]
    n41["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g26["lib/useColorMode.ts"]
    n42["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n46["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n47["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n48["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n70["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n71["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n75["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
  end
  subgraph g27["components/layout/MoreNavItem.tsx"]
    n45["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n72["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
  end
  subgraph g28["components/meetups/PhotoPurge.tsx"]
    n49["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g29["lib/notifications.ts"]
    n50["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n51["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
  end
  subgraph g30["lib/achievements.ts"]
    n54["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g31["lib/pixel/sprite.ts"]
    n62["grid<br/><small>lib/pixel/sprite.ts:11</small>"]
    n63["toSprite<br/><small>lib/pixel/sprite.ts:43</small>"]
    n67["blank<br/><small>lib/pixel/sprite.ts:16</small>"]
    n68["overlay<br/><small>lib/pixel/sprite.ts:31</small>"]
  end
  subgraph g32["lib/custom-theme.ts"]
    n73["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n74["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
  end
  subgraph g33["app/creators/actions.ts"]
    n76["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g34["app/marketplace/actions.ts"]
    n77["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g35["app/meetups/[id]/photo-actions.ts"]
    n78["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g36["components/trends/actions.ts"]
    n79["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n1 --> n11
  n1 --> n12
  n1 --> n13
  n2 --> n14
  n2 --> n15
  n2 --> n16
  n2 --> n17
  n2 --> n18
  n2 --> n19
  n2 --> n20
  n2 --> n21
  n3 --> n4
  n3 --> n22
  n4 --> n21
  n5 --> n23
  n5 --> n24
  n5 --> n25
  n5 --> n26
  n5 --> n27
  n7 --> n28
  n7 --> n29
  n7 --> n30
  n9 --> n31
  n9 --> n32
  n9 --> n33
  n10 --> n34
  n10 --> n35
  n11 --> n35
  n12 --> n36
  n12 --> n35
  n12 --> n37
  n14 --> n38
  n14 --> n21
  n15 --> n39
  n15 --> n40
  n15 --> n41
  n15 --> n42
  n16 --> n43
  n16 --> n44
  n16 --> n45
  n17 --> n46
  n17 --> n47
  n17 --> n42
  n17 --> n48
  n18 --> n49
  n18 --> n50
  n18 --> n51
  n18 --> n21
  n19 --> n52
  n20 --> n53
  n20 --> n22
  n21 --> n53
  n22 --> n53
  n23 --> n27
  n23 --> n54
  n28 --> n55
  n28 --> n56
  n28 --> n57
  n29 --> n58
  n30 --> n58
  n30 --> n59
  n30 --> n60
  n33 --> n61
  n34 --> n62
  n34 --> n63
  n36 --> n64
  n36 --> n65
  n36 --> n66
  n36 --> n67
  n36 --> n68
  n36 --> n63
  n39 --> n69
  n42 --> n5
  n42 --> n70
  n42 --> n71
  n45 --> n72
  n45 --> n41
  n47 --> n73
  n47 --> n74
  n47 --> n70
  n47 --> n75
  n48 --> n5
  n48 --> n70
  n49 --> n76
  n49 --> n77
  n49 --> n78
  n49 --> n79
  n50 --> n21
  n51 --> n21
  n52 --> n21
  n52 --> n22
  n54 --> n21
  n54 --> n22
  n57 --> n22
  n58 --> n13
  n59 --> n13
  n60 --> n13
  n64 --> n67
  n65 --> n62
  n69 --> n27
  t0["+2 more"]:::faint
  n50 -.- t0
  t1["+2 more"]:::faint
  n51 -.- t1
  t2["+2 more"]:::faint
  n54 -.- t2
  t3["+2 more"]:::faint
  n57 -.- t3
  t4["+4 more"]:::faint
  n58 -.- t4
  t5["+3 more"]:::faint
  n59 -.- t5
  t6["+2 more"]:::faint
  n60 -.- t6
  t7["+1 more"]:::faint
  n61 -.- t7
  t8["+1 more"]:::faint
  n71 -.- t8
  t9["+1 more"]:::faint
  n72 -.- t9
  t10["+2 more"]:::faint
  n73 -.- t10
  t11["+1 more"]:::faint
  n76 -.- t11
  t12["+1 more"]:::faint
  n77 -.- t12
  t13["+1 more"]:::faint
  n78 -.- t13
  t14["+1 more"]:::faint
  n79 -.- t14
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/play/blackjack/tables/[id]/page.tsx::TablePage`

80 functions, 115 calls, 33 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/play/blackjack/tables/[id]/page.tsx"]
    n0["TablePage<br/><small>app/play/blackjack/tables/[id]/page.tsx:12</small>"]
  end
  subgraph g1["components/blackjack/MultiTable.tsx"]
    n1["MultiTable<br/><small>components/blackjack/MultiTable.tsx:96</small>"]
    n10["MultiTable.act<br/><small>components/blackjack/MultiTable.tsx:171</small>"]
    n11["MultiTable.play<br/><small>components/blackjack/MultiTable.tsx:177</small>"]
    n12["MultiTable.refresh<br/><small>components/blackjack/MultiTable.tsx:157</small>"]
    n13["SeatView<br/><small>components/blackjack/MultiTable.tsx:33</small>"]
    n14["clockFrom<br/><small>components/blackjack/MultiTable.tsx:24</small>"]
    n15["settled<br/><small>components/blackjack/MultiTable.tsx:31</small>"]
    n43["MultiTable.apply<br/><small>components/blackjack/MultiTable.tsx:116</small>"]
    n46["seatNet<br/><small>components/blackjack/MultiTable.tsx:18</small>"]
    n76["MultiTable.playOutDealer<br/><small>components/blackjack/MultiTable.tsx:133</small>"]
  end
  subgraph g2["components/layout/MartletNav.tsx"]
    n2["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g3["lib/blackjack-tables.ts"]
    n3["listTables<br/><small>lib/blackjack-tables.ts:15</small>"]
    n4["syncTable<br/><small>lib/blackjack-tables.ts:50</small>"]
    n35["call<br/><small>lib/blackjack-tables.ts:43</small>"]
    n37["betAtTable<br/><small>lib/blackjack-tables.ts:53</small>"]
    n38["joinTable<br/><small>lib/blackjack-tables.ts:51</small>"]
    n39["leaveTable<br/><small>lib/blackjack-tables.ts:52</small>"]
    n72["rpcError<br/><small>lib/blackjack-tables.ts:25</small>"]
    n78["actAtTable<br/><small>lib/blackjack-tables.ts:54</small>"]
  end
  subgraph g4["app/play/blackjack/tables/actions.ts"]
    n5["betTableAction<br/><small>app/play/blackjack/tables/actions.ts:30</small>"]
    n6["joinTableAction<br/><small>app/play/blackjack/tables/actions.ts:28</small>"]
    n7["leaveTableAction<br/><small>app/play/blackjack/tables/actions.ts:29</small>"]
    n36["wrap<br/><small>app/play/blackjack/tables/actions.ts:17</small>"]
    n44["actTableAction<br/><small>app/play/blackjack/tables/actions.ts:34</small>"]
    n45["syncTableAction<br/><small>app/play/blackjack/tables/actions.ts:27</small>"]
    n74["friendly<br/><small>app/play/blackjack/tables/actions.ts:10</small>"]
  end
  subgraph g5["components/blackjack/BlackjackTable.tsx"]
    n8["AnimatedNumber<br/><small>components/blackjack/BlackjackTable.tsx:31</small>"]
  end
  subgraph g6["components/blackjack/CardCount.tsx"]
    n9["CardCount<br/><small>components/blackjack/CardCount.tsx:27</small>"]
    n40["setPref<br/><small>components/blackjack/CardCount.tsx:19</small>"]
    n41["signed<br/><small>components/blackjack/CardCount.tsx:24</small>"]
  end
  subgraph g7["components/blackjack/PixelTable.tsx"]
    n16["PixelChip<br/><small>components/blackjack/PixelTable.tsx:15</small>"]
    n17["PixelCoin<br/><small>components/blackjack/PixelTable.tsx:10</small>"]
    n18["RoomWall<br/><small>components/blackjack/PixelTable.tsx:32</small>"]
    n19["feltStyleFor<br/><small>components/blackjack/PixelTable.tsx:25</small>"]
  end
  subgraph g8["components/blackjack/PlayingCard.tsx"]
    n20["PlayingCard<br/><small>components/blackjack/PlayingCard.tsx:16</small>"]
  end
  subgraph g9["components/blackjack/TableChat.tsx"]
    n21["ChatToggle<br/><small>components/blackjack/TableChat.tsx:38</small>"]
    n22["announceSeatChange<br/><small>components/blackjack/TableChat.tsx:33</small>"]
    n54["setChatEnabled<br/><small>components/blackjack/TableChat.tsx:28</small>"]
    n55["useChatEnabled<br/><small>components/blackjack/TableChat.tsx:25</small>"]
  end
  subgraph g10["lib/blackjack-engine.ts"]
    n23["handValue<br/><small>lib/blackjack-engine.ts:49</small>"]
    n24["isPair<br/><small>lib/blackjack-engine.ts:68</small>"]
    n42["liveCount<br/><small>lib/blackjack-engine.ts:104</small>"]
    n53["cardInfo<br/><small>lib/blackjack-engine.ts:43</small>"]
    n75["hiLoSum<br/><small>lib/blackjack-engine.ts:96</small>"]
    n77["isAction<br/><small>lib/blackjack-engine.ts:11</small>"]
  end
  subgraph g11["lib/supabase/client.ts"]
    n25["createClient<br/><small>lib/supabase/client.ts:4</small>"]
  end
  subgraph g12["components/auth/AuthStatus.tsx"]
    n26["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g13["components/layout/AccountMenu.tsx"]
    n27["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n59["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g14["components/layout/MartletNavLinks.tsx"]
    n28["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n62["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n63["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g15["components/layout/ThemeSwitch.tsx"]
    n29["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g16["components/notifications/NotificationBell.tsx"]
    n30["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g17["lib/board.ts"]
    n31["isModerator<br/><small>lib/board.ts:163</small>"]
    n71["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g18["lib/supabase/auth.ts"]
    n32["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n73["requireUser<br/><small>lib/supabase/auth.ts:43</small>"]
  end
  subgraph g19["lib/supabase/env.ts"]
    n33["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n56["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g20["lib/supabase/server.ts"]
    n34["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g21["components/blackjack/pixel-cards.ts"]
    n47["chipSprite<br/><small>components/blackjack/pixel-cards.ts:108</small>"]
    n52["cardFace<br/><small>components/blackjack/pixel-cards.ts:55</small>"]
  end
  subgraph g22["components/pixel/PixelSprite.tsx"]
    n48["PixelSprite<br/><small>components/pixel/PixelSprite.tsx:4</small>"]
  end
  subgraph g23["components/blackjack/rooms.ts"]
    n49["roomFor<br/><small>components/blackjack/rooms.ts:105</small>"]
    n50["tileBackground<br/><small>components/blackjack/rooms.ts:117</small>"]
    n51["feltTile<br/><small>components/blackjack/rooms.ts:126</small>"]
  end
  subgraph g24["components/auth/SignOutButton.tsx"]
    n57["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g25["components/achievements/useEarned.ts"]
    n58["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
  end
  subgraph g26["components/layout/useMenu.ts"]
    n60["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g27["lib/useColorMode.ts"]
    n61["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n65["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n66["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n67["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
  end
  subgraph g28["components/layout/MoreNavItem.tsx"]
    n64["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
  end
  subgraph g29["components/meetups/PhotoPurge.tsx"]
    n68["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g30["lib/notifications.ts"]
    n69["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n70["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
  end
  subgraph g31["lib/pixel/sprite.ts"]
    n79["grid<br/><small>lib/pixel/sprite.ts:11</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n1 --> n11
  n1 --> n12
  n1 --> n13
  n1 --> n14
  n1 --> n15
  n1 --> n16
  n1 --> n17
  n1 --> n18
  n1 --> n19
  n1 --> n20
  n1 --> n21
  n1 --> n22
  n1 --> n23
  n1 --> n24
  n1 --> n25
  n2 --> n26
  n2 --> n27
  n2 --> n28
  n2 --> n29
  n2 --> n30
  n2 --> n31
  n2 --> n32
  n2 --> n33
  n3 --> n33
  n3 --> n34
  n4 --> n35
  n5 --> n36
  n5 --> n37
  n6 --> n36
  n6 --> n38
  n7 --> n36
  n7 --> n39
  n7 --> n4
  n9 --> n40
  n9 --> n41
  n9 --> n42
  n10 --> n43
  n11 --> n44
  n11 --> n10
  n12 --> n45
  n12 --> n43
  n13 --> n46
  n13 --> n20
  n16 --> n47
  n16 --> n48
  n17 --> n48
  n18 --> n49
  n18 --> n50
  n19 --> n51
  n19 --> n49
  n19 --> n50
  n20 --> n52
  n20 --> n48
  n20 --> n53
  n21 --> n54
  n21 --> n55
  n25 --> n56
  n26 --> n57
  n26 --> n33
  n27 --> n58
  n27 --> n59
  n27 --> n60
  n27 --> n61
  n28 --> n62
  n28 --> n63
  n28 --> n64
  n29 --> n65
  n29 --> n66
  n29 --> n61
  n29 --> n67
  n30 --> n68
  n30 --> n69
  n30 --> n70
  n30 --> n33
  n31 --> n71
  n32 --> n56
  n32 --> n34
  n33 --> n56
  n34 --> n56
  n35 --> n72
  n35 --> n73
  n35 --> n34
  n36 --> n74
  n37 --> n35
  n38 --> n35
  n39 --> n35
  n42 --> n75
  n43 --> n76
  n43 --> n14
  n43 --> n15
  n44 --> n36
  n44 --> n77
  n44 --> n78
  n45 --> n36
  n45 --> n4
  n47 --> n79
  n51 --> n79
  n64 --> n60
  n69 --> n33
  n70 --> n33
  n71 --> n33
  n71 --> n34
  n73 --> n32
  n76 --> n46
  n78 --> n35
  t0["+1 more"]:::faint
  n47 -.- t0
  t1["+1 more"]:::faint
  n49 -.- t1
  t2["+1 more"]:::faint
  n50 -.- t2
  t3["+1 more"]:::faint
  n51 -.- t3
  t4["+6 more"]:::faint
  n52 -.- t4
  t5["+1 more"]:::faint
  n58 -.- t5
  t6["+3 more"]:::faint
  n61 -.- t6
  t7["+1 more"]:::faint
  n64 -.- t7
  t8["+4 more"]:::faint
  n66 -.- t8
  t9["+2 more"]:::faint
  n67 -.- t9
  t10["+4 more"]:::faint
  n68 -.- t10
  t11["+2 more"]:::faint
  n69 -.- t11
  t12["+2 more"]:::faint
  n70 -.- t12
  t13["+1 more"]:::faint
  n73 -.- t13
  t14["+1 more"]:::faint
  n75 -.- t14
  t15["+2 more"]:::faint
  n76 -.- t15
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/play/blackjack/tables/page.tsx::TablesPage`

71 functions, 108 calls, 8 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/play/blackjack/tables/page.tsx"]
    n0["TablesPage<br/><small>app/play/blackjack/tables/page.tsx:14</small>"]
  end
  subgraph g1["components/blackjack/rooms.ts"]
    n1["roomFor<br/><small>components/blackjack/rooms.ts:105</small>"]
  end
  subgraph g2["components/layout/MartletNav.tsx"]
    n2["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g3["lib/blackjack-tables.ts"]
    n3["listTables<br/><small>lib/blackjack-tables.ts:15</small>"]
  end
  subgraph g4["lib/pixel/sprite.ts"]
    n4["toSprite<br/><small>lib/pixel/sprite.ts:43</small>"]
  end
  subgraph g5["components/auth/AuthStatus.tsx"]
    n5["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g6["components/layout/AccountMenu.tsx"]
    n6["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n16["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g7["components/layout/MartletNavLinks.tsx"]
    n7["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n19["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n20["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g8["components/layout/ThemeSwitch.tsx"]
    n8["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g9["components/notifications/NotificationBell.tsx"]
    n9["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g10["lib/board.ts"]
    n10["isModerator<br/><small>lib/board.ts:163</small>"]
    n28["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g11["lib/supabase/auth.ts"]
    n11["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n59["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g12["lib/supabase/env.ts"]
    n12["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n29["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g13["lib/supabase/server.ts"]
    n13["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g14["components/auth/SignOutButton.tsx"]
    n14["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g15["components/achievements/useEarned.ts"]
    n15["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n30["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g16["components/layout/useMenu.ts"]
    n17["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g17["lib/useColorMode.ts"]
    n18["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n22["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n23["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n24["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n32["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n33["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n37["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n49["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g18["components/layout/MoreNavItem.tsx"]
    n21["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n34["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n50["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g19["components/meetups/PhotoPurge.tsx"]
    n25["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g20["lib/notifications.ts"]
    n26["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n27["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n42["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n43["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n57["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g21["components/achievements/earn.ts"]
    n31["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n46["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n47["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n48["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g22["lib/custom-theme.ts"]
    n35["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n36["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n51["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n52["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n62["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n63["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n64["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n65["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n66["mix<br/><small>lib/custom-theme.ts:40</small>"]
    n67["shiftLightness<br/><small>lib/custom-theme.ts:68</small>"]
  end
  subgraph g23["app/creators/actions.ts"]
    n38["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g24["app/marketplace/actions.ts"]
    n39["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g25["app/meetups/[id]/photo-actions.ts"]
    n40["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g26["components/trends/actions.ts"]
    n41["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g27["lib/achievement-catalog.ts"]
    n44["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g28["app/achievements/actions.ts"]
    n45["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g29["lib/creators.ts"]
    n53["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
    n68["session<br/><small>lib/creators.ts:49</small>"]
  end
  subgraph g30["lib/marketplace.ts"]
    n54["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
    n69["session<br/><small>lib/marketplace.ts:40</small>"]
  end
  subgraph g31["lib/meetup-photos.ts"]
    n55["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
    n70["session<br/><small>lib/meetup-photos.ts:28</small>"]
  end
  subgraph g32["lib/trends.ts"]
    n56["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g33["lib/meetups.ts"]
    n58["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g34["lib/achievements.ts"]
    n60["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g35["lib/contrast.ts"]
    n61["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n1 --> n4
  n2 --> n5
  n2 --> n6
  n2 --> n7
  n2 --> n8
  n2 --> n9
  n2 --> n10
  n2 --> n11
  n2 --> n12
  n3 --> n12
  n3 --> n13
  n5 --> n14
  n5 --> n12
  n6 --> n15
  n6 --> n16
  n6 --> n17
  n6 --> n18
  n7 --> n19
  n7 --> n20
  n7 --> n21
  n8 --> n22
  n8 --> n23
  n8 --> n18
  n8 --> n24
  n9 --> n25
  n9 --> n26
  n9 --> n27
  n9 --> n12
  n10 --> n28
  n11 --> n29
  n11 --> n13
  n12 --> n29
  n13 --> n29
  n15 --> n30
  n18 --> n31
  n18 --> n32
  n18 --> n33
  n21 --> n34
  n21 --> n17
  n23 --> n35
  n23 --> n36
  n23 --> n32
  n23 --> n37
  n24 --> n31
  n24 --> n32
  n25 --> n38
  n25 --> n39
  n25 --> n40
  n25 --> n41
  n26 --> n42
  n26 --> n43
  n26 --> n12
  n27 --> n42
  n27 --> n43
  n27 --> n12
  n28 --> n12
  n28 --> n13
  n30 --> n44
  n31 --> n45
  n31 --> n46
  n31 --> n47
  n31 --> n48
  n31 --> n44
  n33 --> n49
  n34 --> n50
  n35 --> n51
  n35 --> n52
  n38 --> n53
  n39 --> n54
  n40 --> n55
  n41 --> n56
  n42 --> n57
  n43 --> n58
  n43 --> n59
  n43 --> n12
  n43 --> n13
  n45 --> n44
  n45 --> n60
  n51 --> n61
  n52 --> n62
  n52 --> n63
  n52 --> n64
  n52 --> n65
  n52 --> n66
  n52 --> n67
  n53 --> n68
  n54 --> n69
  n55 --> n70
  n56 --> n12
  n56 --> n13
  n60 --> n12
  n60 --> n13
  n62 --> n61
  n62 --> n65
  n62 --> n67
  n63 --> n66
  n64 --> n65
  n64 --> n66
  n65 --> n67
  n68 --> n12
  n68 --> n13
  n69 --> n12
  n69 --> n13
  n70 --> n12
  n70 --> n13
  t0["+2 more"]:::faint
  n60 -.- t0
  t1["+1 more"]:::faint
  n61 -.- t1
  t2["+1 more"]:::faint
  n65 -.- t2
  t3["+2 more"]:::faint
  n66 -.- t3
  t4["+2 more"]:::faint
  n67 -.- t4
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/play/drift/page.tsx::DriftPage`

80 functions, 114 calls, 73 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/play/drift/page.tsx"]
    n0["DriftPage<br/><small>app/play/drift/page.tsx:13</small>"]
  end
  subgraph g1["components/game/drift/DriftGame.tsx"]
    n1["DriftGame<br/><small>components/game/drift/DriftGame.tsx:260</small>"]
    n14["DriftGame.finish<br/><small>components/game/drift/DriftGame.tsx:471</small>"]
    n15["DriftGame.go<br/><small>components/game/drift/DriftGame.tsx:308</small>"]
    n16["DriftGame.raceCall<br/><small>components/game/drift/DriftGame.tsx:392</small>"]
    n17["DriftGame.raceStart<br/><small>components/game/drift/DriftGame.tsx:506</small>"]
    n18["DriftGame.setRacing<br/><small>components/game/drift/DriftGame.tsx:384</small>"]
    n19["DriftGame.start<br/><small>components/game/drift/DriftGame.tsx:458</small>"]
    n20["DriftGame.watchReplay<br/><small>components/game/drift/DriftGame.tsx:348</small>"]
    n21["World<br/><small>components/game/drift/DriftGame.tsx:70</small>"]
    n22["emptyHud<br/><small>components/game/drift/DriftGame.tsx:47</small>"]
    n23["fmt<br/><small>components/game/drift/DriftGame.tsx:257</small>"]
    n66["GhostCoupe<br/><small>components/game/drift/DriftGame.tsx:55</small>"]
  end
  subgraph g2["components/game/drift/DriftLeaderboard.tsx"]
    n2["DriftLeaderboard<br/><small>components/game/drift/DriftLeaderboard.tsx:13</small>"]
    n37["DriftLeaderboard.load<br/><small>components/game/drift/DriftLeaderboard.tsx:19</small>"]
  end
  subgraph g3["components/layout/MartletNav.tsx"]
    n3["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g4["lib/supabase/auth.ts"]
    n4["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g5["lib/supabase/env.ts"]
    n5["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n44["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g6["app/play/drift/actions.ts"]
    n6["createRaceAction<br/><small>app/play/drift/actions.ts:67</small>"]
    n7["driftGhostsAction<br/><small>app/play/drift/actions.ts:37</small>"]
    n8["joinRaceAction<br/><small>app/play/drift/actions.ts:70</small>"]
    n9["leaveRaceAction<br/><small>app/play/drift/actions.ts:79</small>"]
    n10["raceRoomAction<br/><small>app/play/drift/actions.ts:66</small>"]
    n11["rematchRaceAction<br/><small>app/play/drift/actions.ts:76</small>"]
    n12["startRaceAction<br/><small>app/play/drift/actions.ts:75</small>"]
    n46["raceReply<br/><small>app/play/drift/actions.ts:45</small>"]
    n58["finishRaceAction<br/><small>app/play/drift/actions.ts:83</small>"]
    n59["submitDriftRunAction<br/><small>app/play/drift/actions.ts:30</small>"]
    n63["startDriftRunAction<br/><small>app/play/drift/actions.ts:14</small>"]
    n64["raceReplayAction<br/><small>app/play/drift/actions.ts:56</small>"]
  end
  subgraph g7["components/achievements/earn.ts"]
    n13["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n54["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n55["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n56["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g8["components/game/drift/DriftMinimap.tsx"]
    n24["DriftMinimap<br/><small>components/game/drift/DriftMinimap.tsx:11</small>"]
  end
  subgraph g9["components/game/drift/DriftRacePanel.tsx"]
    n25["DriftRacePanel<br/><small>components/game/drift/DriftRacePanel.tsx:12</small>"]
  end
  subgraph g10["components/game/drift/ReplayControls.tsx"]
    n26["ReplayControls<br/><small>components/game/drift/ReplayControls.tsx:18</small>"]
  end
  subgraph g11["components/game/drift/ReplayRig.tsx"]
    n27["ReplayRig<br/><small>components/game/drift/ReplayRig.tsx:24</small>"]
  end
  subgraph g12["components/game/drift/drift-map.ts"]
    n28["createDriftMap<br/><small>components/game/drift/drift-map.ts:16</small>"]
    n68["syncDriftMap<br/><small>components/game/drift/drift-map.ts:34</small>"]
  end
  subgraph g13["components/game/drift/engine.ts"]
    n29["DriftEngine.constructor<br/><small>components/game/drift/engine.ts:24</small>"]
    n60["DriftEngine.final<br/><small>components/game/drift/engine.ts:73</small>"]
    n62["DriftEngine.reset<br/><small>components/game/drift/engine.ts:26</small>"]
    n69["DriftEngine.advance<br/><small>components/game/drift/engine.ts:58</small>"]
    n70["SmokePool.attach<br/><small>components/game/drift/engine.ts:83</small>"]
    n71["SmokePool.constructor<br/><small>components/game/drift/engine.ts:80</small>"]
    n72["SmokePool.emit<br/><small>components/game/drift/engine.ts:84</small>"]
    n73["SmokePool.update<br/><small>components/game/drift/engine.ts:91</small>"]
  end
  subgraph g14["components/map/map-mode.ts"]
    n30["useMapColorMode<br/><small>components/map/map-mode.ts:23</small>"]
  end
  subgraph g15["components/pixel/Gamepad.tsx"]
    n31["Gamepad<br/><small>components/pixel/Gamepad.tsx:60</small>"]
    n32["HandheldExit<br/><small>components/pixel/Gamepad.tsx:43</small>"]
    n33["useHandheld<br/><small>components/pixel/Gamepad.tsx:24</small>"]
  end
  subgraph g16["lib/drift-map.ts"]
    n34["lngLatToWorld<br/><small>lib/drift-map.ts:12</small>"]
  end
  subgraph g17["lib/drift-race-channel.ts"]
    n35["openRaceChannel<br/><small>lib/drift-race-channel.ts:16</small>"]
  end
  subgraph g18["lib/drift-replay.ts"]
    n36["clampOrbit<br/><small>lib/drift-replay.ts:62</small>"]
  end
  subgraph g19["components/auth/AuthStatus.tsx"]
    n38["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g20["components/layout/AccountMenu.tsx"]
    n39["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
  end
  subgraph g21["components/layout/MartletNavLinks.tsx"]
    n40["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
  end
  subgraph g22["components/layout/ThemeSwitch.tsx"]
    n41["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g23["components/notifications/NotificationBell.tsx"]
    n42["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g24["lib/board.ts"]
    n43["isModerator<br/><small>lib/board.ts:163</small>"]
  end
  subgraph g25["lib/supabase/server.ts"]
    n45["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g26["lib/drift-race.ts"]
    n47["createRaceRoom<br/><small>lib/drift-race.ts:45</small>"]
    n50["joinRaceRoom<br/><small>lib/drift-race.ts:46</small>"]
    n51["leaveRaceRoom<br/><small>lib/drift-race.ts:50</small>"]
    n52["rematchRaceRoom<br/><small>lib/drift-race.ts:48</small>"]
  end
  subgraph g27["lib/drift-tracks.ts"]
    n48["isTrackId<br/><small>lib/drift-tracks.ts:20</small>"]
    n76["signAt<br/><small>lib/drift-tracks.ts:23</small>"]
  end
  subgraph g28["lib/drift-scores.ts"]
    n49["getDriftGhosts<br/><small>lib/drift-scores.ts:53</small>"]
  end
  subgraph g29["app/achievements/actions.ts"]
    n53["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g30["lib/achievement-catalog.ts"]
    n57["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g31["lib/drift-ghost.ts"]
    n61["encodeSample<br/><small>lib/drift-ghost.ts:11</small>"]
    n74["ghostAt<br/><small>lib/drift-ghost.ts:17</small>"]
  end
  subgraph g32["components/game/drift/Coupe.tsx"]
    n65["Coupe<br/><small>components/game/drift/Coupe.tsx:41</small>"]
  end
  subgraph g33["components/game/drift/TrackScene.tsx"]
    n67["TrackScene<br/><small>components/game/drift/TrackScene.tsx:46</small>"]
  end
  subgraph g34["lib/drift-hud.ts"]
    n75["passing<br/><small>lib/drift-hud.ts:14</small>"]
  end
  subgraph g35["lib/drift.ts"]
    n77["driftAngle<br/><small>lib/drift.ts:26</small>"]
    n78["forwardOf<br/><small>lib/drift.ts:16</small>"]
    n79["nearest<br/><small>lib/drift.ts:125</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n1 --> n11
  n1 --> n12
  n1 --> n13
  n1 --> n14
  n1 --> n15
  n1 --> n16
  n1 --> n17
  n1 --> n18
  n1 --> n19
  n1 --> n20
  n1 --> n21
  n1 --> n22
  n1 --> n23
  n1 --> n24
  n1 --> n25
  n1 --> n26
  n1 --> n27
  n1 --> n28
  n1 --> n29
  n1 --> n30
  n1 --> n31
  n1 --> n32
  n1 --> n33
  n1 --> n34
  n1 --> n35
  n1 --> n36
  n2 --> n37
  n3 --> n38
  n3 --> n39
  n3 --> n40
  n3 --> n41
  n3 --> n42
  n3 --> n43
  n3 --> n4
  n3 --> n5
  n4 --> n44
  n4 --> n45
  n5 --> n44
  n6 --> n46
  n6 --> n47
  n6 --> n48
  n7 --> n49
  n7 --> n48
  n8 --> n46
  n8 --> n50
  n9 --> n46
  n9 --> n51
  n10 --> n46
  n11 --> n46
  n11 --> n52
  n11 --> n48
  n12 --> n46
  n13 --> n53
  n13 --> n54
  n13 --> n55
  n13 --> n56
  n13 --> n57
  n14 --> n7
  n14 --> n58
  n14 --> n59
  n14 --> n13
  n14 --> n15
  n14 -.->|?| n60
  n14 --> n61
  n17 --> n15
  n17 --> n18
  n17 --> n22
  n17 -.->|?| n62
  n19 --> n63
  n19 --> n15
  n19 --> n18
  n19 --> n22
  n19 -.->|?| n62
  n20 --> n64
  n21 --> n13
  n21 --> n65
  n21 --> n66
  n21 --> n67
  n21 --> n68
  n21 -.->|?| n69
  n21 -.->|?| n70
  n21 --> n71
  n21 -.->|?| n72
  n21 -.->|?| n73
  n21 --> n61
  n21 --> n74
  n21 --> n75
  n21 --> n76
  n21 --> n77
  n21 --> n78
  n21 --> n79
  n22 --> n76
  n27 --> n65
  n27 --> n68
  n27 --> n74
  n27 --> n36
  n29 --> n62
  n38 --> n5
  n42 --> n5
  n45 --> n44
  n53 --> n57
  n63 --> n48
  n66 --> n65
  n69 --> n77
  t0["+2 more"]:::faint
  n21 -.- t0
  t1["+2 more"]:::faint
  n26 -.- t1
  t2["+6 more"]:::faint
  n27 -.- t2
  t3["+4 more"]:::faint
  n28 -.- t3
  t4["+2 more"]:::faint
  n30 -.- t4
  t5["+6 more"]:::faint
  n31 -.- t5
  t6["+1 more"]:::faint
  n33 -.- t6
  t7["+2 more"]:::faint
  n35 -.- t7
  t8["+1 more"]:::faint
  n37 -.- t8
  t9["+1 more"]:::faint
  n38 -.- t9
  t10["+4 more"]:::faint
  n39 -.- t10
  t11["+3 more"]:::faint
  n40 -.- t11
  t12["+4 more"]:::faint
  n41 -.- t12
  t13["+3 more"]:::faint
  n42 -.- t13
  t14["+1 more"]:::faint
  n43 -.- t14
  t15["+1 more"]:::faint
  n47 -.- t15
  t16["+2 more"]:::faint
  n49 -.- t16
  t17["+1 more"]:::faint
  n50 -.- t17
  t18["+2 more"]:::faint
  n51 -.- t18
  t19["+1 more"]:::faint
  n52 -.- t19
  t20["+1 more"]:::faint
  n53 -.- t20
  t21["+1 more"]:::faint
  n58 -.- t21
  t22["+2 more"]:::faint
  n59 -.- t22
  t23["+1 more"]:::faint
  n60 -.- t23
  t24["+3 more"]:::faint
  n62 -.- t24
  t25["+1 more"]:::faint
  n63 -.- t25
  t26["+1 more"]:::faint
  n64 -.- t26
  t27["+2 more"]:::faint
  n65 -.- t27
  t28["+3 more"]:::faint
  n67 -.- t28
  t29["+1 more"]:::faint
  n68 -.- t29
  t30["+5 more"]:::faint
  n69 -.- t30
  t31["+2 more"]:::faint
  n74 -.- t31
  t32["+1 more"]:::faint
  n77 -.- t32
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/play/page.tsx::PlayPage`

80 functions, 106 calls, 15 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/play/page.tsx"]
    n0["PlayPage<br/><small>app/play/page.tsx:9</small>"]
  end
  subgraph g1["components/game/FlightLeaderboard.tsx"]
    n1["FlightLeaderboard<br/><small>components/game/FlightLeaderboard.tsx:13</small>"]
    n4["FlightLeaderboard.load<br/><small>components/game/FlightLeaderboard.tsx:18</small>"]
  end
  subgraph g2["components/game/MartletFlight.tsx"]
    n2["MartletFlight<br/><small>components/game/MartletFlight.tsx:34</small>"]
    n7["MartletFlight.reset<br/><small>components/game/MartletFlight.tsx:77</small>"]
    n8["MartletFlight.resize<br/><small>components/game/MartletFlight.tsx:87</small>"]
    n9["MartletFlight.spawn<br/><small>components/game/MartletFlight.tsx:81</small>"]
    n10["readBest<br/><small>components/game/MartletFlight.tsx:29</small>"]
  end
  subgraph g3["components/layout/MartletNav.tsx"]
    n3["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g4["app/play/actions.ts"]
    n5["startRunAction<br/><small>app/play/actions.ts:7</small>"]
    n23["leaderboardAction<br/><small>app/play/actions.ts:16</small>"]
  end
  subgraph g5["components/avatar/look.ts"]
    n6["readLook<br/><small>components/avatar/look.ts:30</small>"]
    n25["parseLook<br/><small>components/avatar/look.ts:12</small>"]
  end
  subgraph g6["components/pixel/Gamepad.tsx"]
    n11["Gamepad<br/><small>components/pixel/Gamepad.tsx:60</small>"]
    n12["HandheldExit<br/><small>components/pixel/Gamepad.tsx:43</small>"]
    n13["useHandheld<br/><small>components/pixel/Gamepad.tsx:24</small>"]
    n26["Gamepad.button<br/><small>components/pixel/Gamepad.tsx:99</small>"]
    n27["Gamepad.track<br/><small>components/pixel/Gamepad.tsx:88</small>"]
    n28["buzz<br/><small>components/pixel/Gamepad.tsx:52</small>"]
    n29["useTouchScreen<br/><small>components/pixel/Gamepad.tsx:15</small>"]
  end
  subgraph g7["lib/useColorMode.ts"]
    n14["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n36["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n40["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n41["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n56["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n57["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n61["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n73["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g8["components/auth/AuthStatus.tsx"]
    n15["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g9["components/layout/AccountMenu.tsx"]
    n16["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n34["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g10["components/layout/MartletNavLinks.tsx"]
    n17["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n37["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n38["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g11["components/layout/ThemeSwitch.tsx"]
    n18["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g12["components/notifications/NotificationBell.tsx"]
    n19["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g13["lib/board.ts"]
    n20["isModerator<br/><small>lib/board.ts:163</small>"]
    n45["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g14["lib/supabase/auth.ts"]
    n21["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g15["lib/supabase/env.ts"]
    n22["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n46["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g16["lib/flight-scores.ts"]
    n24["startFlightRun<br/><small>lib/flight-scores.ts:18</small>"]
    n48["getFlightLeaderboard<br/><small>lib/flight-scores.ts:35</small>"]
    n49["signedInClient<br/><small>lib/flight-scores.ts:10</small>"]
  end
  subgraph g17["components/pixel/PixelSprite.tsx"]
    n30["PixelSprite<br/><small>components/pixel/PixelSprite.tsx:4</small>"]
  end
  subgraph g18["components/pixel/gamepad-sprites.ts"]
    n31["dpadSprite<br/><small>components/pixel/gamepad-sprites.ts:40</small>"]
    n50["buttonSprite<br/><small>components/pixel/gamepad-sprites.ts:79</small>"]
    n51["dirsAt<br/><small>components/pixel/gamepad-sprites.ts:92</small>"]
  end
  subgraph g19["components/auth/SignOutButton.tsx"]
    n32["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g20["components/achievements/useEarned.ts"]
    n33["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n54["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g21["components/layout/useMenu.ts"]
    n35["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g22["components/layout/MoreNavItem.tsx"]
    n39["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n58["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n74["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g23["components/meetups/PhotoPurge.tsx"]
    n42["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g24["lib/notifications.ts"]
    n43["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n44["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n66["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n67["notificationClient<br/><small>lib/notifications.ts:31</small>"]
  end
  subgraph g25["lib/supabase/server.ts"]
    n47["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g26["lib/pixel/sprite.ts"]
    n52["grid<br/><small>lib/pixel/sprite.ts:11</small>"]
    n53["toSprite<br/><small>lib/pixel/sprite.ts:43</small>"]
  end
  subgraph g27["components/achievements/earn.ts"]
    n55["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n70["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n71["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n72["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g28["lib/custom-theme.ts"]
    n59["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n60["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n75["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n76["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
  end
  subgraph g29["app/creators/actions.ts"]
    n62["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g30["app/marketplace/actions.ts"]
    n63["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g31["app/meetups/[id]/photo-actions.ts"]
    n64["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g32["components/trends/actions.ts"]
    n65["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g33["lib/achievement-catalog.ts"]
    n68["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g34["app/achievements/actions.ts"]
    n69["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g35["lib/creators.ts"]
    n77["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g36["lib/marketplace.ts"]
    n78["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
  end
  subgraph g37["lib/meetup-photos.ts"]
    n79["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n1 --> n4
  n2 --> n5
  n2 --> n6
  n2 --> n7
  n2 --> n8
  n2 --> n9
  n2 --> n10
  n2 --> n11
  n2 --> n12
  n2 --> n13
  n2 --> n14
  n3 --> n15
  n3 --> n16
  n3 --> n17
  n3 --> n18
  n3 --> n19
  n3 --> n20
  n3 --> n21
  n3 --> n22
  n4 --> n23
  n5 --> n24
  n6 --> n25
  n11 --> n26
  n11 --> n27
  n11 --> n28
  n11 --> n29
  n11 --> n30
  n11 --> n31
  n13 --> n29
  n15 --> n32
  n15 --> n22
  n16 --> n33
  n16 --> n34
  n16 --> n35
  n16 --> n36
  n17 --> n37
  n17 --> n38
  n17 --> n39
  n18 --> n14
  n18 --> n40
  n18 --> n36
  n18 --> n41
  n19 --> n42
  n19 --> n43
  n19 --> n44
  n19 --> n22
  n20 --> n45
  n21 --> n46
  n21 --> n47
  n22 --> n46
  n23 --> n48
  n24 --> n49
  n26 --> n30
  n26 --> n50
  n27 --> n51
  n31 --> n52
  n31 --> n53
  n33 --> n54
  n36 --> n55
  n36 --> n56
  n36 --> n57
  n39 --> n58
  n39 --> n35
  n40 --> n59
  n40 --> n60
  n40 --> n56
  n40 --> n61
  n41 --> n55
  n41 --> n56
  n42 --> n62
  n42 --> n63
  n42 --> n64
  n42 --> n65
  n43 --> n66
  n43 --> n67
  n43 --> n22
  n44 --> n66
  n44 --> n67
  n44 --> n22
  n45 --> n22
  n45 --> n47
  n47 --> n46
  n48 --> n49
  n49 --> n22
  n49 --> n47
  n50 --> n52
  n50 --> n53
  n54 --> n68
  n55 --> n69
  n55 --> n70
  n55 --> n71
  n55 --> n72
  n55 --> n68
  n57 --> n73
  n58 --> n74
  n59 --> n75
  n59 --> n76
  n62 --> n77
  n63 --> n78
  n64 --> n79
  n67 --> n22
  n67 --> n47
  n69 --> n68
  t0["+1 more"]:::faint
  n65 -.- t0
  t1["+1 more"]:::faint
  n66 -.- t1
  t2["+2 more"]:::faint
  n67 -.- t2
  t3["+1 more"]:::faint
  n69 -.- t3
  t4["+1 more"]:::faint
  n75 -.- t4
  t5["+6 more"]:::faint
  n76 -.- t5
  t6["+1 more"]:::faint
  n77 -.- t6
  t7["+1 more"]:::faint
  n78 -.- t7
  t8["+1 more"]:::faint
  n79 -.- t8
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/play/reso/page.tsx::ResoGuessPage`

80 functions, 107 calls, 15 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/play/reso/page.tsx"]
    n0["ResoGuessPage<br/><small>app/play/reso/page.tsx:12</small>"]
  end
  subgraph g1["components/game/reso/ResoGuess.tsx"]
    n1["ResoGuess<br/><small>components/game/reso/ResoGuess.tsx:81</small>"]
    n6["ResoLeaderboard<br/><small>components/game/reso/ResoGuess.tsx:50</small>"]
    n7["RevealCard<br/><small>components/game/reso/ResoGuess.tsx:27</small>"]
    n8["firstOpenRound<br/><small>components/game/reso/ResoGuess.tsx:21</small>"]
    n20["distanceText<br/><small>components/game/reso/ResoGuess.tsx:25</small>"]
    n21["metres<br/><small>components/game/reso/ResoGuess.tsx:19</small>"]
    n22["nearestStation<br/><small>components/game/reso/ResoGuess.tsx:20</small>"]
  end
  subgraph g2["components/layout/MartletNav.tsx"]
    n2["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g3["lib/supabase/auth.ts"]
    n3["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g4["lib/supabase/env.ts"]
    n4["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n16["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g5["app/play/reso/actions.ts"]
    n5["startResoPlayAction<br/><small>app/play/reso/actions.ts:5</small>"]
    n19["resoLeaderboardAction<br/><small>app/play/reso/actions.ts:15</small>"]
  end
  subgraph g6["components/map/ResoMap.tsx"]
    n9["ResoMap<br/><small>components/map/ResoMap.tsx:100</small>"]
    n24["addResoLayers<br/><small>components/map/ResoMap.tsx:51</small>"]
    n25["drawGuessLine<br/><small>components/map/ResoMap.tsx:82</small>"]
    n26["popupContent<br/><small>components/map/ResoMap.tsx:21</small>"]
    n47["point<br/><small>components/map/ResoMap.tsx:17</small>"]
  end
  subgraph g7["components/auth/AuthStatus.tsx"]
    n10["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g8["components/layout/AccountMenu.tsx"]
    n11["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n32["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g9["components/layout/MartletNavLinks.tsx"]
    n12["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n35["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n36["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g10["components/layout/ThemeSwitch.tsx"]
    n13["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g11["components/notifications/NotificationBell.tsx"]
    n14["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g12["lib/board.ts"]
    n15["isModerator<br/><small>lib/board.ts:163</small>"]
    n44["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g13["lib/supabase/server.ts"]
    n17["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g14["lib/reso-guess.ts"]
    n18["startResoPlay<br/><small>lib/reso-guess.ts:23</small>"]
    n45["signedInClient<br/><small>lib/reso-guess.ts:15</small>"]
    n46["getResoLeaderboard<br/><small>lib/reso-guess.ts:48</small>"]
  end
  subgraph g15["lib/reso.ts"]
    n23["connectionsFor<br/><small>lib/reso.ts:34</small>"]
  end
  subgraph g16["components/map/map-config.ts"]
    n27["createCampusMap<br/><small>components/map/map-config.ts:23</small>"]
  end
  subgraph g17["components/map/map-credit.ts"]
    n28["collapseCredit<br/><small>components/map/map-credit.ts:8</small>"]
    n51["collapseCredit.collapse<br/><small>components/map/map-credit.ts:9</small>"]
  end
  subgraph g18["components/map/map-mode.ts"]
    n29["useMapColorMode<br/><small>components/map/map-mode.ts:23</small>"]
    n48["initialMapStyle<br/><small>components/map/map-mode.ts:14</small>"]
    n49["trackMapStyle<br/><small>components/map/map-mode.ts:17</small>"]
    n67["domMode<br/><small>components/map/map-mode.ts:11</small>"]
  end
  subgraph g19["components/auth/SignOutButton.tsx"]
    n30["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g20["components/achievements/useEarned.ts"]
    n31["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n53["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g21["components/layout/useMenu.ts"]
    n33["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g22["lib/useColorMode.ts"]
    n34["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n38["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n39["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n40["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n55["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n56["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n60["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n75["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g23["components/layout/MoreNavItem.tsx"]
    n37["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n57["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n76["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g24["components/meetups/PhotoPurge.tsx"]
    n41["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g25["lib/notifications.ts"]
    n42["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n43["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n65["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n66["notificationClient<br/><small>lib/notifications.ts:31</small>"]
  end
  subgraph g26["components/map/mcgill-buildings.ts"]
    n50["showMcgillBuildings<br/><small>components/map/mcgill-buildings.ts:18</small>"]
    n69["showMcgillBuildings.add<br/><small>components/map/mcgill-buildings.ts:19</small>"]
  end
  subgraph g27["components/map/map-style.ts"]
    n52["styleForMode<br/><small>components/map/map-style.ts:18</small>"]
  end
  subgraph g28["components/achievements/earn.ts"]
    n54["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n72["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n73["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n74["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g29["lib/custom-theme.ts"]
    n58["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n59["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n77["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n78["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
  end
  subgraph g30["app/creators/actions.ts"]
    n61["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g31["app/marketplace/actions.ts"]
    n62["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g32["app/meetups/[id]/photo-actions.ts"]
    n63["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g33["components/trends/actions.ts"]
    n64["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g34["components/map/dark-buildings.ts"]
    n68["enhanceDarkBuildings<br/><small>components/map/dark-buildings.ts:10</small>"]
  end
  subgraph g35["lib/achievement-catalog.ts"]
    n70["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g36["app/achievements/actions.ts"]
    n71["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g37["lib/creators.ts"]
    n79["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n2 --> n10
  n2 --> n11
  n2 --> n12
  n2 --> n13
  n2 --> n14
  n2 --> n15
  n2 --> n3
  n2 --> n4
  n3 --> n16
  n3 --> n17
  n4 --> n16
  n5 --> n18
  n6 --> n19
  n7 --> n20
  n7 --> n21
  n7 --> n22
  n7 --> n23
  n9 --> n24
  n9 --> n25
  n9 --> n26
  n9 --> n27
  n9 --> n28
  n9 --> n29
  n9 --> n23
  n10 --> n30
  n10 --> n4
  n11 --> n31
  n11 --> n32
  n11 --> n33
  n11 --> n34
  n12 --> n35
  n12 --> n36
  n12 --> n37
  n13 --> n38
  n13 --> n39
  n13 --> n34
  n13 --> n40
  n14 --> n41
  n14 --> n42
  n14 --> n43
  n14 --> n4
  n15 --> n44
  n17 --> n16
  n18 --> n45
  n19 --> n46
  n22 --> n21
  n24 --> n47
  n27 --> n48
  n27 --> n49
  n27 --> n50
  n28 --> n51
  n29 --> n52
  n29 --> n38
  n31 --> n53
  n34 --> n54
  n34 --> n55
  n34 --> n56
  n37 --> n57
  n37 --> n33
  n39 --> n58
  n39 --> n59
  n39 --> n55
  n39 --> n60
  n40 --> n54
  n40 --> n55
  n41 --> n61
  n41 --> n62
  n41 --> n63
  n41 --> n64
  n42 --> n65
  n42 --> n66
  n42 --> n4
  n43 --> n65
  n43 --> n66
  n43 --> n4
  n44 --> n4
  n44 --> n17
  n45 --> n4
  n45 --> n17
  n46 --> n45
  n48 --> n67
  n48 --> n52
  n49 --> n68
  n50 --> n69
  n53 --> n70
  n54 --> n71
  n54 --> n72
  n54 --> n73
  n54 --> n74
  n54 --> n70
  n56 --> n75
  n57 --> n76
  n58 --> n77
  n58 --> n78
  n61 --> n79
  n66 --> n4
  n66 --> n17
  n71 --> n70
  t0["+1 more"]:::faint
  n62 -.- t0
  t1["+1 more"]:::faint
  n63 -.- t1
  t2["+1 more"]:::faint
  n64 -.- t2
  t3["+1 more"]:::faint
  n65 -.- t3
  t4["+2 more"]:::faint
  n66 -.- t4
  t5["+1 more"]:::faint
  n71 -.- t5
  t6["+1 more"]:::faint
  n77 -.- t6
  t7["+6 more"]:::faint
  n78 -.- t7
  t8["+1 more"]:::faint
  n79 -.- t8
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/play/skies/page.tsx::SkiesPage`

80 functions, 104 calls, 21 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/play/skies/page.tsx"]
    n0["SkiesPage<br/><small>app/play/skies/page.tsx:24</small>"]
    n1["upcomingSpots<br/><small>app/play/skies/page.tsx:17</small>"]
  end
  subgraph g1["components/game/skies/MartletSkies.tsx"]
    n2["MartletSkies<br/><small>components/game/skies/MartletSkies.tsx:45</small>"]
    n7["MartletSkies.load<br/><small>components/game/skies/MartletSkies.tsx:70</small>"]
    n8["MartletSkies.padTo<br/><small>components/game/skies/MartletSkies.tsx:95</small>"]
    n9["readVisited<br/><small>components/game/skies/MartletSkies.tsx:35</small>"]
  end
  subgraph g2["components/layout/MartletNav.tsx"]
    n3["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g3["lib/landmarks.ts"]
    n4["listLandmarks<br/><small>lib/landmarks.ts:96</small>"]
    n32["currentUserId<br/><small>lib/landmarks.ts:58</small>"]
    n33["unlockCounts<br/><small>lib/landmarks.ts:63</small>"]
  end
  subgraph g4["lib/meetups.ts"]
    n5["listMeetups<br/><small>lib/meetups.ts:123</small>"]
    n36["currentUserId<br/><small>lib/meetups.ts:72</small>"]
    n37["guestMeetups<br/><small>lib/meetups.ts:115</small>"]
    n38["toSummary<br/><small>lib/meetups.ts:98</small>"]
    n39["userReactions<br/><small>lib/meetups.ts:78</small>"]
    n72["firstCount<br/><small>lib/meetups.ts:63</small>"]
    n73["hostName<br/><small>lib/meetups.ts:67</small>"]
  end
  subgraph g5["components/avatar/look.ts"]
    n6["plumageOf<br/><small>components/avatar/look.ts:38</small>"]
    n41["readLook<br/><small>components/avatar/look.ts:30</small>"]
    n75["parseLook<br/><small>components/avatar/look.ts:12</small>"]
  end
  subgraph g6["components/game/skies/skies-math.ts"]
    n10["zoomFor<br/><small>components/game/skies/skies-math.ts:60</small>"]
  end
  subgraph g7["components/game/skies/skies-sprites.ts"]
    n11["backFrames<br/><small>components/game/skies/skies-sprites.ts:55</small>"]
  end
  subgraph g8["components/map/landmark-tower.ts"]
    n12["towerSvg<br/><small>components/map/landmark-tower.ts:137</small>"]
    n13["towerTier<br/><small>components/map/landmark-tower.ts:17</small>"]
    n45["grid<br/><small>components/map/landmark-tower.ts:121</small>"]
    n77["towerGrid<br/><small>components/map/landmark-tower.ts:41</small>"]
  end
  subgraph g9["components/map/map-credit.ts"]
    n14["collapseCredit<br/><small>components/map/map-credit.ts:8</small>"]
    n46["collapseCredit.collapse<br/><small>components/map/map-credit.ts:9</small>"]
  end
  subgraph g10["components/map/map-mode.ts"]
    n15["initialMapStyle<br/><small>components/map/map-mode.ts:14</small>"]
    n16["trackMapStyle<br/><small>components/map/map-mode.ts:17</small>"]
    n17["useMapColorMode<br/><small>components/map/map-mode.ts:23</small>"]
    n47["domMode<br/><small>components/map/map-mode.ts:11</small>"]
  end
  subgraph g11["components/map/mcgill-buildings.ts"]
    n18["showMcgillBuildings<br/><small>components/map/mcgill-buildings.ts:18</small>"]
    n51["showMcgillBuildings.add<br/><small>components/map/mcgill-buildings.ts:19</small>"]
  end
  subgraph g12["components/pixel/Gamepad.tsx"]
    n19["Gamepad<br/><small>components/pixel/Gamepad.tsx:60</small>"]
    n20["HandheldExit<br/><small>components/pixel/Gamepad.tsx:43</small>"]
    n21["useHandheld<br/><small>components/pixel/Gamepad.tsx:24</small>"]
    n52["Gamepad.button<br/><small>components/pixel/Gamepad.tsx:99</small>"]
    n53["Gamepad.track<br/><small>components/pixel/Gamepad.tsx:88</small>"]
    n54["buzz<br/><small>components/pixel/Gamepad.tsx:52</small>"]
    n55["useTouchScreen<br/><small>components/pixel/Gamepad.tsx:15</small>"]
  end
  subgraph g13["components/pixel/PixelSprite.tsx"]
    n22["PixelSprite<br/><small>components/pixel/PixelSprite.tsx:4</small>"]
  end
  subgraph g14["lib/pixel/sprite.ts"]
    n23["spriteSvg<br/><small>lib/pixel/sprite.ts:63</small>"]
    n43["grid<br/><small>lib/pixel/sprite.ts:11</small>"]
    n44["toSprite<br/><small>lib/pixel/sprite.ts:43</small>"]
  end
  subgraph g15["components/auth/AuthStatus.tsx"]
    n24["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g16["components/layout/AccountMenu.tsx"]
    n25["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n59["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g17["components/layout/MartletNavLinks.tsx"]
    n26["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n62["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n63["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g18["components/layout/ThemeSwitch.tsx"]
    n27["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g19["components/notifications/NotificationBell.tsx"]
    n28["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g20["lib/board.ts"]
    n29["isModerator<br/><small>lib/board.ts:163</small>"]
    n70["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g21["lib/supabase/auth.ts"]
    n30["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g22["lib/supabase/env.ts"]
    n31["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n71["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g23["lib/mock-landmarks.ts"]
    n34["getMockLandmarks<br/><small>lib/mock-landmarks.ts:7</small>"]
  end
  subgraph g24["lib/supabase/server.ts"]
    n35["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g25["lib/mock-meetups.ts"]
    n40["getMockMeetups<br/><small>lib/mock-meetups.ts:38</small>"]
    n74["sample<br/><small>lib/mock-meetups.ts:8</small>"]
  end
  subgraph g26["lib/pixel/palette.ts"]
    n42["martletRamp<br/><small>lib/pixel/palette.ts:67</small>"]
    n76["shade<br/><small>lib/pixel/palette.ts:53</small>"]
  end
  subgraph g27["components/map/map-style.ts"]
    n48["styleForMode<br/><small>components/map/map-style.ts:18</small>"]
  end
  subgraph g28["components/map/dark-buildings.ts"]
    n49["enhanceDarkBuildings<br/><small>components/map/dark-buildings.ts:10</small>"]
  end
  subgraph g29["lib/useColorMode.ts"]
    n50["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n61["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n65["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n66["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
  end
  subgraph g30["components/pixel/gamepad-sprites.ts"]
    n56["dpadSprite<br/><small>components/pixel/gamepad-sprites.ts:40</small>"]
    n78["buttonSprite<br/><small>components/pixel/gamepad-sprites.ts:79</small>"]
    n79["dirsAt<br/><small>components/pixel/gamepad-sprites.ts:92</small>"]
  end
  subgraph g31["components/auth/SignOutButton.tsx"]
    n57["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g32["components/achievements/useEarned.ts"]
    n58["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
  end
  subgraph g33["components/layout/useMenu.ts"]
    n60["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g34["components/layout/MoreNavItem.tsx"]
    n64["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
  end
  subgraph g35["components/meetups/PhotoPurge.tsx"]
    n67["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g36["lib/notifications.ts"]
    n68["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n69["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n2 --> n6
  n2 --> n7
  n2 --> n8
  n2 --> n9
  n2 --> n10
  n2 --> n11
  n2 --> n12
  n2 --> n13
  n2 --> n14
  n2 --> n15
  n2 --> n16
  n2 --> n17
  n2 --> n18
  n2 --> n19
  n2 --> n20
  n2 --> n21
  n2 --> n22
  n2 --> n23
  n3 --> n24
  n3 --> n25
  n3 --> n26
  n3 --> n27
  n3 --> n28
  n3 --> n29
  n3 --> n30
  n3 --> n31
  n4 --> n32
  n4 --> n33
  n4 --> n34
  n4 --> n31
  n4 --> n35
  n5 --> n36
  n5 --> n37
  n5 --> n38
  n5 --> n39
  n5 --> n40
  n5 --> n31
  n5 --> n35
  n7 --> n6
  n7 --> n41
  n11 --> n42
  n11 --> n43
  n11 --> n44
  n12 --> n45
  n14 --> n46
  n15 --> n47
  n15 --> n48
  n16 --> n49
  n17 --> n48
  n17 --> n50
  n18 --> n51
  n19 --> n52
  n19 --> n53
  n19 --> n54
  n19 --> n55
  n19 --> n22
  n19 --> n56
  n21 --> n55
  n24 --> n57
  n24 --> n31
  n25 --> n58
  n25 --> n59
  n25 --> n60
  n25 --> n61
  n26 --> n62
  n26 --> n63
  n26 --> n64
  n27 --> n50
  n27 --> n65
  n27 --> n61
  n27 --> n66
  n28 --> n67
  n28 --> n68
  n28 --> n69
  n28 --> n31
  n29 --> n70
  n30 --> n71
  n30 --> n35
  n31 --> n71
  n35 --> n71
  n37 --> n38
  n38 --> n72
  n38 --> n73
  n40 --> n74
  n41 --> n75
  n42 --> n76
  n45 --> n77
  n52 --> n22
  n52 --> n78
  n53 --> n79
  n56 --> n43
  n56 --> n44
  n64 --> n60
  n68 --> n31
  n69 --> n31
  n70 --> n31
  n70 --> n35
  n78 --> n43
  n78 --> n44
  t0["+1 more"]:::faint
  n58 -.- t0
  t1["+3 more"]:::faint
  n61 -.- t1
  t2["+1 more"]:::faint
  n64 -.- t2
  t3["+4 more"]:::faint
  n65 -.- t3
  t4["+2 more"]:::faint
  n66 -.- t4
  t5["+4 more"]:::faint
  n67 -.- t5
  t6["+2 more"]:::faint
  n68 -.- t6
  t7["+2 more"]:::faint
  n69 -.- t7
  t8["+1 more"]:::faint
  n74 -.- t8
  t9["+1 more"]:::faint
  n77 -.- t9
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/profile/page.tsx::ProfilePage`

80 functions, 128 calls, 20 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/profile/page.tsx"]
    n0["ProfilePage<br/><small>app/profile/page.tsx:41</small>"]
    n1["loadProfile<br/><small>app/profile/page.tsx:24</small>"]
  end
  subgraph g1["components/auth/SignOutButton.tsx"]
    n2["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g2["components/courses/CourseCodesForm.tsx"]
    n3["CourseCodesForm<br/><small>components/courses/CourseCodesForm.tsx:10</small>"]
    n13["CourseCodesForm.remove<br/><small>components/courses/CourseCodesForm.tsx:30</small>"]
  end
  subgraph g3["components/layout/MartletNav.tsx"]
    n4["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g4["components/profile/BlockedPeople.tsx"]
    n5["BlockedPeople<br/><small>components/profile/BlockedPeople.tsx:8</small>"]
  end
  subgraph g5["components/profile/DisplayNameForm.tsx"]
    n6["DisplayNameForm<br/><small>components/profile/DisplayNameForm.tsx:6</small>"]
  end
  subgraph g6["components/profile/ProfileActivity.tsx"]
    n7["ProfileActivity<br/><small>components/profile/ProfileActivity.tsx:12</small>"]
  end
  subgraph g7["components/settings/AppearancePicker.tsx"]
    n8["AppearancePicker<br/><small>components/settings/AppearancePicker.tsx:44</small>"]
    n27["AppearancePicker.pick<br/><small>components/settings/AppearancePicker.tsx:52</small>"]
    n28["Preview<br/><small>components/settings/AppearancePicker.tsx:17</small>"]
  end
  subgraph g8["lib/board.ts"]
    n9["isModerator<br/><small>lib/board.ts:163</small>"]
    n33["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g9["lib/courses.ts"]
    n10["listMyCourses<br/><small>lib/courses.ts:44</small>"]
    n69["removeMyCourse<br/><small>lib/courses.ts:81</small>"]
    n70["searchCourses<br/><small>lib/courses.ts:24</small>"]
  end
  subgraph g10["lib/supabase/auth.ts"]
    n11["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n34["requireUser<br/><small>lib/supabase/auth.ts:43</small>"]
    n67["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g11["lib/supabase/env.ts"]
    n12["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n36["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g12["components/courses/CourseSearch.tsx"]
    n14["CourseSearch<br/><small>components/courses/CourseSearch.tsx:17</small>"]
    n39["CourseSearch.changeQuery<br/><small>components/courses/CourseSearch.tsx:41</small>"]
    n40["CourseSearch.pick<br/><small>components/courses/CourseSearch.tsx:51</small>"]
  end
  subgraph g13["components/auth/AuthStatus.tsx"]
    n15["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g14["components/layout/AccountMenu.tsx"]
    n16["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n43["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g15["components/layout/MartletNavLinks.tsx"]
    n17["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n45["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n46["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g16["components/layout/ThemeSwitch.tsx"]
    n18["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g17["components/notifications/NotificationBell.tsx"]
    n19["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g18["components/profile/UnblockButton.tsx"]
    n20["UnblockButton<br/><small>components/profile/UnblockButton.tsx:6</small>"]
  end
  subgraph g19["lib/blocks.ts"]
    n21["listMyBlocks<br/><small>lib/blocks.ts:27</small>"]
    n79["unblockUser<br/><small>lib/blocks.ts:20</small>"]
  end
  subgraph g20["components/profile/CompletedLandmarks.tsx"]
    n22["CompletedLandmarks<br/><small>components/profile/CompletedLandmarks.tsx:5</small>"]
  end
  subgraph g21["components/profile/ProfileMeetupList.tsx"]
    n23["ProfileMeetupList<br/><small>components/profile/ProfileMeetupList.tsx:21</small>"]
  end
  subgraph g22["lib/landmarks.ts"]
    n24["listLandmarks<br/><small>lib/landmarks.ts:96</small>"]
    n53["currentUserId<br/><small>lib/landmarks.ts:58</small>"]
    n54["unlockCounts<br/><small>lib/landmarks.ts:63</small>"]
  end
  subgraph g23["lib/meetups.ts"]
    n25["listMeetups<br/><small>lib/meetups.ts:123</small>"]
    n56["currentUserId<br/><small>lib/meetups.ts:72</small>"]
    n57["guestMeetups<br/><small>lib/meetups.ts:115</small>"]
    n58["toSummary<br/><small>lib/meetups.ts:98</small>"]
    n59["userReactions<br/><small>lib/meetups.ts:78</small>"]
  end
  subgraph g24["lib/profile-history.ts"]
    n26["listProfileMeetupHistory<br/><small>lib/profile-history.ts:10</small>"]
  end
  subgraph g25["lib/useColorMode.ts"]
    n29["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n30["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n31["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n32["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n63["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n64["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n66["resolve<br/><small>lib/useColorMode.ts:52</small>"]
  end
  subgraph g26["lib/supabase/server.ts"]
    n35["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g27["app/profile/course-actions.ts"]
    n37["removeCourse<br/><small>app/profile/course-actions.ts:40</small>"]
    n38["findCourses<br/><small>app/profile/course-actions.ts:10</small>"]
    n68["run<br/><small>app/profile/course-actions.ts:20</small>"]
  end
  subgraph g28["lib/course-codes.ts"]
    n41["normalizeCourseQuery<br/><small>lib/course-codes.ts:19</small>"]
  end
  subgraph g29["components/achievements/useEarned.ts"]
    n42["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n71["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g30["components/layout/useMenu.ts"]
    n44["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g31["components/layout/MoreNavItem.tsx"]
    n47["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n72["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
  end
  subgraph g32["components/meetups/PhotoPurge.tsx"]
    n48["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g33["lib/notifications.ts"]
    n49["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n50["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n77["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n78["notificationClient<br/><small>lib/notifications.ts:31</small>"]
  end
  subgraph g34["app/board/actions.ts"]
    n51["unblockAction<br/><small>app/board/actions.ts:114</small>"]
  end
  subgraph g35["components/landmarks/LandmarkPreviewCard.tsx"]
    n52["LandmarkPreviewCard<br/><small>components/landmarks/LandmarkPreviewCard.tsx:6</small>"]
  end
  subgraph g36["lib/mock-landmarks.ts"]
    n55["getMockLandmarks<br/><small>lib/mock-landmarks.ts:7</small>"]
  end
  subgraph g37["lib/mock-meetups.ts"]
    n60["getMockMeetups<br/><small>lib/mock-meetups.ts:38</small>"]
  end
  subgraph g38["lib/custom-theme.ts"]
    n61["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n62["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
  end
  subgraph g39["components/achievements/earn.ts"]
    n65["earn<br/><small>components/achievements/earn.ts:45</small>"]
  end
  subgraph g40["app/creators/actions.ts"]
    n73["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g41["app/marketplace/actions.ts"]
    n74["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g42["app/meetups/[id]/photo-actions.ts"]
    n75["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g43["components/trends/actions.ts"]
    n76["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n0 --> n9
  n1 --> n10
  n1 --> n11
  n1 --> n12
  n3 --> n13
  n3 --> n14
  n4 --> n15
  n4 --> n16
  n4 --> n17
  n4 --> n18
  n4 --> n19
  n4 --> n9
  n4 --> n11
  n4 --> n12
  n5 --> n20
  n5 --> n21
  n7 --> n22
  n7 --> n23
  n7 --> n24
  n7 --> n25
  n7 --> n26
  n8 --> n27
  n8 --> n28
  n8 --> n29
  n8 --> n30
  n8 --> n31
  n8 --> n32
  n9 --> n33
  n10 --> n34
  n10 --> n12
  n10 --> n35
  n11 --> n36
  n11 --> n35
  n12 --> n36
  n13 --> n37
  n14 --> n38
  n14 --> n39
  n14 --> n40
  n14 --> n41
  n15 --> n2
  n15 --> n12
  n16 --> n42
  n16 --> n43
  n16 --> n44
  n16 --> n31
  n17 --> n45
  n17 --> n46
  n17 --> n47
  n18 --> n29
  n18 --> n30
  n18 --> n31
  n18 --> n32
  n19 --> n48
  n19 --> n49
  n19 --> n50
  n19 --> n12
  n20 --> n51
  n21 --> n12
  n21 --> n35
  n22 --> n52
  n24 --> n53
  n24 --> n54
  n24 --> n55
  n24 --> n12
  n24 --> n35
  n25 --> n56
  n25 --> n57
  n25 --> n58
  n25 --> n59
  n25 --> n60
  n25 --> n12
  n25 --> n35
  n26 --> n34
  n26 --> n35
  n30 --> n61
  n30 --> n62
  n30 --> n63
  n30 --> n64
  n31 --> n65
  n31 --> n63
  n31 --> n66
  n32 --> n65
  n32 --> n63
  n33 --> n12
  n33 --> n35
  n34 --> n67
  n34 --> n11
  n35 --> n36
  n37 --> n68
  n37 --> n69
  n38 --> n70
  n39 --> n41
  n40 --> n39
  n42 --> n71
  n47 --> n72
  n47 --> n44
  n48 --> n73
  n48 --> n74
  n48 --> n75
  n48 --> n76
  n49 --> n77
  n49 --> n78
  n49 --> n12
  n50 --> n77
  n50 --> n78
  n50 --> n12
  n51 --> n79
  n57 --> n58
  n69 --> n34
  n69 --> n12
  n69 --> n35
  n70 --> n41
  n70 --> n34
  n70 --> n12
  n70 --> n35
  n78 --> n67
  n78 --> n12
  n78 --> n35
  n79 --> n34
  n79 --> n35
  t0["+2 more"]:::faint
  n58 -.- t0
  t1["+1 more"]:::faint
  n60 -.- t1
  t2["+2 more"]:::faint
  n61 -.- t2
  t3["+5 more"]:::faint
  n65 -.- t3
  t4["+1 more"]:::faint
  n66 -.- t4
  t5["+1 more"]:::faint
  n69 -.- t5
  t6["+1 more"]:::faint
  n71 -.- t6
  t7["+1 more"]:::faint
  n72 -.- t7
  t8["+1 more"]:::faint
  n73 -.- t8
  t9["+1 more"]:::faint
  n74 -.- t9
  t10["+1 more"]:::faint
  n75 -.- t10
  t11["+1 more"]:::faint
  n76 -.- t11
  t12["+1 more"]:::faint
  n77 -.- t12
  t13["+1 more"]:::faint
  n78 -.- t13
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/progress/page.tsx::ProgressPage`

80 functions, 123 calls, 53 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/progress/page.tsx"]
    n0["ProgressPage<br/><small>app/progress/page.tsx:23</small>"]
  end
  subgraph g1["components/achievements/EarnActivity.tsx"]
    n1["EarnActivity<br/><small>components/achievements/EarnActivity.tsx:11</small>"]
  end
  subgraph g2["components/achievements/EarnOnMount.tsx"]
    n2["EarnOnMount<br/><small>components/achievements/EarnOnMount.tsx:7</small>"]
  end
  subgraph g3["components/layout/MartletNav.tsx"]
    n3["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g4["components/progress/GrowthTree.tsx"]
    n4["GrowthTree<br/><small>components/progress/GrowthTree.tsx:38</small>"]
    n24["GrowthTree.paths<br/><small>components/progress/GrowthTree.tsx:42</small>"]
  end
  subgraph g5["components/progress/pixel-tree.ts"]
    n5["treeColors<br/><small>components/progress/pixel-tree.ts:93</small>"]
    n25["pixelScene<br/><small>components/progress/pixel-tree.ts:526</small>"]
    n60["birdPaths<br/><small>components/progress/pixel-tree.ts:458</small>"]
    n61["newGrid<br/><small>components/progress/pixel-tree.ts:123</small>"]
    n62["paintFruit<br/><small>components/progress/pixel-tree.ts:505</small>"]
    n63["paintLandscape<br/><small>components/progress/pixel-tree.ts:189</small>"]
    n64["paintSmallPlant<br/><small>components/progress/pixel-tree.ts:333</small>"]
    n65["paintTree<br/><small>components/progress/pixel-tree.ts:353</small>"]
    n66["pickFruitSpots<br/><small>components/progress/pixel-tree.ts:471</small>"]
    n67["toPaths<br/><small>components/progress/pixel-tree.ts:437</small>"]
  end
  subgraph g6["lib/activity-achievements.ts"]
    n6["satisfiedActivityAchievements<br/><small>lib/activity-achievements.ts:96</small>"]
    n26["landmarkSetCounts<br/><small>lib/activity-achievements.ts:52</small>"]
    n68["landmarkSetCounts.count<br/><small>lib/activity-achievements.ts:53</small>"]
  end
  subgraph g7["lib/activity-counts.ts"]
    n7["loadActivityCounts<br/><small>lib/activity-counts.ts:19</small>"]
  end
  subgraph g8["lib/landmarks.ts"]
    n8["listLandmarks<br/><small>lib/landmarks.ts:96</small>"]
    n9["listMyUnlocks<br/><small>lib/landmarks.ts:153</small>"]
    n34["currentUserId<br/><small>lib/landmarks.ts:58</small>"]
    n35["unlockCounts<br/><small>lib/landmarks.ts:63</small>"]
    n38["signPhotos<br/><small>lib/landmarks.ts:71</small>"]
  end
  subgraph g9["lib/progress.ts"]
    n10["bloomLevel<br/><small>lib/progress.ts:65</small>"]
    n11["meetupsToNextBloom<br/><small>lib/progress.ts:72</small>"]
    n12["parseSpecies<br/><small>lib/progress.ts:52</small>"]
    n13["treeStage<br/><small>lib/progress.ts:20</small>"]
    n14["unlocksToNextStage<br/><small>lib/progress.ts:27</small>"]
  end
  subgraph g10["lib/supabase/env.ts"]
    n15["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n39["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g11["components/achievements/earn.ts"]
    n16["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n41["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n42["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n43["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g12["components/auth/AuthStatus.tsx"]
    n17["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g13["components/layout/AccountMenu.tsx"]
    n18["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n47["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g14["components/layout/MartletNavLinks.tsx"]
    n19["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n50["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n51["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g15["components/layout/ThemeSwitch.tsx"]
    n20["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g16["components/notifications/NotificationBell.tsx"]
    n21["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g17["lib/board.ts"]
    n22["isModerator<br/><small>lib/board.ts:163</small>"]
    n59["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g18["lib/supabase/auth.ts"]
    n23["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g19["lib/creators.ts"]
    n27["getMyCreator<br/><small>lib/creators.ts:118</small>"]
    n28["listMyRequests<br/><small>lib/creators.ts:133</small>"]
    n69["getCreator<br/><small>lib/creators.ts:105</small>"]
    n70["session<br/><small>lib/creators.ts:49</small>"]
    n71["toRequests<br/><small>lib/creators.ts:123</small>"]
  end
  subgraph g20["lib/marketplace.ts"]
    n29["listListings<br/><small>lib/marketplace.ts:65</small>"]
    n74["session<br/><small>lib/marketplace.ts:40</small>"]
    n75["toListings<br/><small>lib/marketplace.ts:49</small>"]
  end
  subgraph g21["lib/meetups.ts"]
    n30["listMeetups<br/><small>lib/meetups.ts:123</small>"]
    n77["currentUserId<br/><small>lib/meetups.ts:72</small>"]
    n78["guestMeetups<br/><small>lib/meetups.ts:115</small>"]
    n79["toSummary<br/><small>lib/meetups.ts:98</small>"]
  end
  subgraph g22["lib/places.ts"]
    n31["listMySuggestions<br/><small>lib/places.ts:94</small>"]
    n32["listPlaces<br/><small>lib/places.ts:42</small>"]
  end
  subgraph g23["lib/trends.ts"]
    n33["listTrends<br/><small>lib/trends.ts:77</small>"]
  end
  subgraph g24["lib/mock-landmarks.ts"]
    n36["getMockLandmarks<br/><small>lib/mock-landmarks.ts:7</small>"]
  end
  subgraph g25["lib/supabase/server.ts"]
    n37["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g26["app/achievements/actions.ts"]
    n40["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g27["lib/achievement-catalog.ts"]
    n44["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g28["components/auth/SignOutButton.tsx"]
    n45["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g29["components/achievements/useEarned.ts"]
    n46["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
  end
  subgraph g30["components/layout/useMenu.ts"]
    n48["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g31["lib/useColorMode.ts"]
    n49["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n53["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n54["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n55["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
  end
  subgraph g32["components/layout/MoreNavItem.tsx"]
    n52["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
  end
  subgraph g33["components/meetups/PhotoPurge.tsx"]
    n56["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g34["lib/notifications.ts"]
    n57["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n58["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
  end
  subgraph g35["lib/blocks.ts"]
    n72["blockedIds<br/><small>lib/blocks.ts:38</small>"]
    n73["inList<br/><small>lib/blocks.ts:45</small>"]
  end
  subgraph g36["lib/mock-listings.ts"]
    n76["getMockListings<br/><small>lib/mock-listings.ts:15</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n0 --> n4
  n0 --> n5
  n0 --> n6
  n0 --> n7
  n0 --> n8
  n0 --> n9
  n0 --> n10
  n0 --> n11
  n0 --> n12
  n0 --> n13
  n0 --> n14
  n0 --> n15
  n1 --> n16
  n2 --> n16
  n3 --> n17
  n3 --> n18
  n3 --> n19
  n3 --> n20
  n3 --> n21
  n3 --> n22
  n3 --> n23
  n3 --> n15
  n4 --> n24
  n4 --> n25
  n4 --> n5
  n7 --> n26
  n7 --> n27
  n7 --> n28
  n7 --> n8
  n7 --> n29
  n7 --> n30
  n7 --> n31
  n7 --> n32
  n7 --> n23
  n7 --> n15
  n7 --> n33
  n8 --> n34
  n8 --> n35
  n8 --> n36
  n8 --> n15
  n8 --> n37
  n9 --> n34
  n9 --> n38
  n9 --> n15
  n9 --> n37
  n11 --> n10
  n14 --> n13
  n15 --> n39
  n16 --> n40
  n16 --> n41
  n16 --> n42
  n16 --> n43
  n16 --> n44
  n17 --> n45
  n17 --> n15
  n18 --> n46
  n18 --> n47
  n18 --> n48
  n18 --> n49
  n19 --> n50
  n19 --> n51
  n19 --> n52
  n20 --> n53
  n20 --> n54
  n20 --> n49
  n20 --> n55
  n21 --> n56
  n21 --> n57
  n21 --> n58
  n21 --> n15
  n22 --> n59
  n23 --> n39
  n23 --> n37
  n25 --> n60
  n25 --> n61
  n25 --> n62
  n25 --> n63
  n25 --> n64
  n25 --> n65
  n25 --> n66
  n25 --> n67
  n26 --> n68
  n27 --> n69
  n27 --> n70
  n28 --> n70
  n28 --> n71
  n29 --> n72
  n29 --> n73
  n29 --> n74
  n29 --> n75
  n29 --> n76
  n29 --> n15
  n30 --> n77
  n30 --> n78
  n30 --> n79
  n30 --> n15
  n30 --> n37
  n31 --> n15
  n32 --> n15
  n33 --> n15
  n37 --> n39
  n40 --> n44
  n49 --> n16
  n52 --> n48
  n55 --> n16
  n57 --> n15
  n58 --> n15
  n59 --> n15
  n59 --> n37
  n60 --> n61
  n60 --> n67
  n62 --> n61
  n63 --> n61
  n69 --> n70
  n69 --> n15
  n70 --> n15
  n70 --> n37
  n74 --> n15
  n74 --> n37
  n78 --> n79
  t0["+2 more"]:::faint
  n30 -.- t0
  t1["+1 more"]:::faint
  n31 -.- t1
  t2["+2 more"]:::faint
  n32 -.- t2
  t3["+4 more"]:::faint
  n33 -.- t3
  t4["+1 more"]:::faint
  n40 -.- t4
  t5["+1 more"]:::faint
  n46 -.- t5
  t6["+2 more"]:::faint
  n49 -.- t6
  t7["+1 more"]:::faint
  n52 -.- t7
  t8["+4 more"]:::faint
  n54 -.- t8
  t9["+1 more"]:::faint
  n55 -.- t9
  t10["+4 more"]:::faint
  n56 -.- t10
  t11["+2 more"]:::faint
  n57 -.- t11
  t12["+2 more"]:::faint
  n58 -.- t12
  t13["+1 more"]:::faint
  n60 -.- t13
  t14["+1 more"]:::faint
  n62 -.- t14
  t15["+4 more"]:::faint
  n63 -.- t15
  t16["+1 more"]:::faint
  n64 -.- t16
  t17["+7 more"]:::faint
  n65 -.- t17
  t18["+2 more"]:::faint
  n66 -.- t18
  t19["+3 more"]:::faint
  n69 -.- t19
  t20["+1 more"]:::faint
  n71 -.- t20
  t21["+3 more"]:::faint
  n75 -.- t21
  t22["+1 more"]:::faint
  n76 -.- t22
  t23["+2 more"]:::faint
  n79 -.- t23
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/reso/page.tsx::ResoPage`

80 functions, 103 calls, 14 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/reso/page.tsx"]
    n0["ResoPage<br/><small>app/reso/page.tsx:8</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n1["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["components/map/ResoMap.tsx"]
    n2["ResoMap<br/><small>components/map/ResoMap.tsx:100</small>"]
    n12["addResoLayers<br/><small>components/map/ResoMap.tsx:51</small>"]
    n13["drawGuessLine<br/><small>components/map/ResoMap.tsx:82</small>"]
    n14["popupContent<br/><small>components/map/ResoMap.tsx:21</small>"]
    n38["point<br/><small>components/map/ResoMap.tsx:17</small>"]
  end
  subgraph g3["components/reso/MetroStatus.tsx"]
    n3["MetroStatus<br/><small>components/reso/MetroStatus.tsx:9</small>"]
    n19["label<br/><small>components/reso/MetroStatus.tsx:6</small>"]
  end
  subgraph g4["components/auth/AuthStatus.tsx"]
    n4["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g5["components/layout/AccountMenu.tsx"]
    n5["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n23["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g6["components/layout/MartletNavLinks.tsx"]
    n6["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n26["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n27["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g7["components/layout/ThemeSwitch.tsx"]
    n7["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g8["components/notifications/NotificationBell.tsx"]
    n8["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g9["lib/board.ts"]
    n9["isModerator<br/><small>lib/board.ts:163</small>"]
    n35["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g10["lib/supabase/auth.ts"]
    n10["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
  end
  subgraph g11["lib/supabase/env.ts"]
    n11["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n36["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g12["components/map/map-config.ts"]
    n15["createCampusMap<br/><small>components/map/map-config.ts:23</small>"]
  end
  subgraph g13["components/map/map-credit.ts"]
    n16["collapseCredit<br/><small>components/map/map-credit.ts:8</small>"]
    n42["collapseCredit.collapse<br/><small>components/map/map-credit.ts:9</small>"]
  end
  subgraph g14["components/map/map-mode.ts"]
    n17["useMapColorMode<br/><small>components/map/map-mode.ts:23</small>"]
    n39["initialMapStyle<br/><small>components/map/map-mode.ts:14</small>"]
    n40["trackMapStyle<br/><small>components/map/map-mode.ts:17</small>"]
    n59["domMode<br/><small>components/map/map-mode.ts:11</small>"]
  end
  subgraph g15["lib/reso.ts"]
    n18["connectionsFor<br/><small>lib/reso.ts:34</small>"]
  end
  subgraph g16["lib/stm.ts"]
    n20["getMetroStatus<br/><small>lib/stm.ts:68</small>"]
    n44["parseMetroStatus<br/><small>lib/stm.ts:32</small>"]
    n62["arr<br/><small>lib/stm.ts:18</small>"]
    n63["num<br/><small>lib/stm.ts:19</small>"]
    n64["rec<br/><small>lib/stm.ts:17</small>"]
    n65["text<br/><small>lib/stm.ts:26</small>"]
  end
  subgraph g17["components/auth/SignOutButton.tsx"]
    n21["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g18["components/achievements/useEarned.ts"]
    n22["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n45["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g19["components/layout/useMenu.ts"]
    n24["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g20["lib/useColorMode.ts"]
    n25["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n29["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n30["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n31["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n47["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n48["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n52["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n71["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g21["components/layout/MoreNavItem.tsx"]
    n28["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n49["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n72["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g22["components/meetups/PhotoPurge.tsx"]
    n32["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g23["lib/notifications.ts"]
    n33["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n34["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n57["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n58["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n79["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g24["lib/supabase/server.ts"]
    n37["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g25["components/map/mcgill-buildings.ts"]
    n41["showMcgillBuildings<br/><small>components/map/mcgill-buildings.ts:18</small>"]
    n61["showMcgillBuildings.add<br/><small>components/map/mcgill-buildings.ts:19</small>"]
  end
  subgraph g26["components/map/map-style.ts"]
    n43["styleForMode<br/><small>components/map/map-style.ts:18</small>"]
  end
  subgraph g27["components/achievements/earn.ts"]
    n46["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n68["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n69["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n70["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g28["lib/custom-theme.ts"]
    n50["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n51["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n73["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n74["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
  end
  subgraph g29["app/creators/actions.ts"]
    n53["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g30["app/marketplace/actions.ts"]
    n54["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g31["app/meetups/[id]/photo-actions.ts"]
    n55["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g32["components/trends/actions.ts"]
    n56["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g33["components/map/dark-buildings.ts"]
    n60["enhanceDarkBuildings<br/><small>components/map/dark-buildings.ts:10</small>"]
  end
  subgraph g34["lib/achievement-catalog.ts"]
    n66["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g35["app/achievements/actions.ts"]
    n67["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g36["lib/creators.ts"]
    n75["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g37["lib/marketplace.ts"]
    n76["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
  end
  subgraph g38["lib/meetup-photos.ts"]
    n77["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
  end
  subgraph g39["lib/trends.ts"]
    n78["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n1 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n1 --> n10
  n1 --> n11
  n2 --> n12
  n2 --> n13
  n2 --> n14
  n2 --> n15
  n2 --> n16
  n2 --> n17
  n2 --> n18
  n3 --> n19
  n3 --> n20
  n4 --> n21
  n4 --> n11
  n5 --> n22
  n5 --> n23
  n5 --> n24
  n5 --> n25
  n6 --> n26
  n6 --> n27
  n6 --> n28
  n7 --> n29
  n7 --> n30
  n7 --> n25
  n7 --> n31
  n8 --> n32
  n8 --> n33
  n8 --> n34
  n8 --> n11
  n9 --> n35
  n10 --> n36
  n10 --> n37
  n11 --> n36
  n12 --> n38
  n15 --> n39
  n15 --> n40
  n15 --> n41
  n16 --> n42
  n17 --> n43
  n17 --> n29
  n20 --> n44
  n22 --> n45
  n25 --> n46
  n25 --> n47
  n25 --> n48
  n28 --> n49
  n28 --> n24
  n30 --> n50
  n30 --> n51
  n30 --> n47
  n30 --> n52
  n31 --> n46
  n31 --> n47
  n32 --> n53
  n32 --> n54
  n32 --> n55
  n32 --> n56
  n33 --> n57
  n33 --> n58
  n33 --> n11
  n34 --> n57
  n34 --> n58
  n34 --> n11
  n35 --> n11
  n35 --> n37
  n37 --> n36
  n39 --> n59
  n39 --> n43
  n40 --> n60
  n41 --> n61
  n44 --> n62
  n44 --> n63
  n44 --> n64
  n44 --> n65
  n45 --> n66
  n46 --> n67
  n46 --> n68
  n46 --> n69
  n46 --> n70
  n46 --> n66
  n48 --> n71
  n49 --> n72
  n50 --> n73
  n50 --> n74
  n53 --> n75
  n54 --> n76
  n55 --> n77
  n56 --> n78
  n57 --> n79
  n58 --> n11
  n58 --> n37
  n65 --> n62
  n67 --> n66
  n78 --> n11
  n78 --> n37
  t0["+2 more"]:::faint
  n58 -.- t0
  t1["+1 more"]:::faint
  n65 -.- t1
  t2["+1 more"]:::faint
  n67 -.- t2
  t3["+1 more"]:::faint
  n73 -.- t3
  t4["+6 more"]:::faint
  n74 -.- t4
  t5["+1 more"]:::faint
  n75 -.- t5
  t6["+1 more"]:::faint
  n76 -.- t6
  t7["+1 more"]:::faint
  n77 -.- t7
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/signup/page.tsx::SignupPage`

60 functions, 83 calls, 11 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/signup/page.tsx"]
    n0["SignupPage<br/><small>app/signup/page.tsx:6</small>"]
  end
  subgraph g1["components/auth/AuthPage.tsx"]
    n1["AuthPage<br/><small>components/auth/AuthPage.tsx:9</small>"]
  end
  subgraph g2["components/auth/AuthForm.tsx"]
    n2["AuthForm<br/><small>components/auth/AuthForm.tsx:10</small>"]
  end
  subgraph g3["components/auth/SignOutButton.tsx"]
    n3["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g4["components/layout/MartletNav.tsx"]
    n4["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g5["lib/supabase/auth.ts"]
    n5["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n59["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g6["lib/supabase/env.ts"]
    n6["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n14["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g7["lib/supabase/redirect.ts"]
    n7["safeRedirectPath<br/><small>lib/supabase/redirect.ts:4</small>"]
  end
  subgraph g8["components/auth/AuthStatus.tsx"]
    n8["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g9["components/layout/AccountMenu.tsx"]
    n9["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n17["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g10["components/layout/MartletNavLinks.tsx"]
    n10["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n20["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n21["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g11["components/layout/ThemeSwitch.tsx"]
    n11["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g12["components/notifications/NotificationBell.tsx"]
    n12["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g13["lib/board.ts"]
    n13["isModerator<br/><small>lib/board.ts:163</small>"]
    n29["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g14["lib/supabase/server.ts"]
    n15["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g15["components/achievements/useEarned.ts"]
    n16["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n30["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g16["components/layout/useMenu.ts"]
    n18["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g17["lib/useColorMode.ts"]
    n19["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n23["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n24["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n25["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n32["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n33["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n37["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n49["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g18["components/layout/MoreNavItem.tsx"]
    n22["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n34["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n50["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g19["components/meetups/PhotoPurge.tsx"]
    n26["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g20["lib/notifications.ts"]
    n27["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n28["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n42["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n43["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n57["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g21["components/achievements/earn.ts"]
    n31["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n46["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n47["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n48["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g22["lib/custom-theme.ts"]
    n35["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n36["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n51["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n52["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
  end
  subgraph g23["app/creators/actions.ts"]
    n38["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g24["app/marketplace/actions.ts"]
    n39["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g25["app/meetups/[id]/photo-actions.ts"]
    n40["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g26["components/trends/actions.ts"]
    n41["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g27["lib/achievement-catalog.ts"]
    n44["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g28["app/achievements/actions.ts"]
    n45["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g29["lib/creators.ts"]
    n53["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
  end
  subgraph g30["lib/marketplace.ts"]
    n54["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
  end
  subgraph g31["lib/meetup-photos.ts"]
    n55["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
  end
  subgraph g32["lib/trends.ts"]
    n56["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g33["lib/meetups.ts"]
    n58["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  n0 --> n1
  n1 --> n2
  n1 --> n3
  n1 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n4 --> n8
  n4 --> n9
  n4 --> n10
  n4 --> n11
  n4 --> n12
  n4 --> n13
  n4 --> n5
  n4 --> n6
  n5 --> n14
  n5 --> n15
  n6 --> n14
  n8 --> n3
  n8 --> n6
  n9 --> n16
  n9 --> n17
  n9 --> n18
  n9 --> n19
  n10 --> n20
  n10 --> n21
  n10 --> n22
  n11 --> n23
  n11 --> n24
  n11 --> n19
  n11 --> n25
  n12 --> n26
  n12 --> n27
  n12 --> n28
  n12 --> n6
  n13 --> n29
  n15 --> n14
  n16 --> n30
  n19 --> n31
  n19 --> n32
  n19 --> n33
  n22 --> n34
  n22 --> n18
  n24 --> n35
  n24 --> n36
  n24 --> n32
  n24 --> n37
  n25 --> n31
  n25 --> n32
  n26 --> n38
  n26 --> n39
  n26 --> n40
  n26 --> n41
  n27 --> n42
  n27 --> n43
  n27 --> n6
  n28 --> n42
  n28 --> n43
  n28 --> n6
  n29 --> n6
  n29 --> n15
  n30 --> n44
  n31 --> n45
  n31 --> n46
  n31 --> n47
  n31 --> n48
  n31 --> n44
  n33 --> n49
  n34 --> n50
  n35 --> n51
  n35 --> n52
  n38 --> n53
  n39 --> n54
  n40 --> n55
  n41 --> n56
  n42 --> n57
  n43 --> n58
  n43 --> n59
  n43 --> n6
  n43 --> n15
  n45 --> n44
  n56 --> n6
  n56 --> n15
  t0["+1 more"]:::faint
  n45 -.- t0
  t1["+1 more"]:::faint
  n51 -.- t1
  t2["+6 more"]:::faint
  n52 -.- t2
  t3["+1 more"]:::faint
  n53 -.- t3
  t4["+1 more"]:::faint
  n54 -.- t4
  t5["+1 more"]:::faint
  n55 -.- t5
  classDef faint fill:#eee,stroke:#bbb,color:#777
```

## `app/study-rooms/page.tsx::StudyRoomsPage`

68 functions, 103 calls, 8 cut off by limits

```mermaid
flowchart LR
  subgraph g0["app/study-rooms/page.tsx"]
    n0["StudyRoomsPage<br/><small>app/study-rooms/page.tsx:10</small>"]
  end
  subgraph g1["components/layout/MartletNav.tsx"]
    n1["MartletNav<br/><small>components/layout/MartletNav.tsx:16</small>"]
  end
  subgraph g2["components/auth/AuthStatus.tsx"]
    n2["AuthStatus<br/><small>components/auth/AuthStatus.tsx:10</small>"]
  end
  subgraph g3["components/layout/AccountMenu.tsx"]
    n3["AccountMenu<br/><small>components/layout/AccountMenu.tsx:28</small>"]
    n12["AccountMenu.here<br/><small>components/layout/AccountMenu.tsx:48</small>"]
  end
  subgraph g4["components/layout/MartletNavLinks.tsx"]
    n4["MartletNavLinks<br/><small>components/layout/MartletNavLinks.tsx:18</small>"]
    n15["MartletNavLinks.current<br/><small>components/layout/MartletNavLinks.tsx:23</small>"]
    n16["MartletNavLinks.tone<br/><small>components/layout/MartletNavLinks.tsx:24</small>"]
  end
  subgraph g5["components/layout/ThemeSwitch.tsx"]
    n5["ThemeSwitch<br/><small>components/layout/ThemeSwitch.tsx:15</small>"]
  end
  subgraph g6["components/notifications/NotificationBell.tsx"]
    n6["NotificationBell<br/><small>components/notifications/NotificationBell.tsx:12</small>"]
  end
  subgraph g7["lib/board.ts"]
    n7["isModerator<br/><small>lib/board.ts:163</small>"]
    n24["session<br/><small>lib/board.ts:37</small>"]
  end
  subgraph g8["lib/supabase/auth.ts"]
    n8["getCurrentUser<br/><small>lib/supabase/auth.ts:21</small>"]
    n56["AuthRequiredError.constructor<br/><small>lib/supabase/auth.ts:11</small>"]
  end
  subgraph g9["lib/supabase/env.ts"]
    n9["getDataMode<br/><small>lib/supabase/env.ts:16</small>"]
    n25["getSupabaseConfig<br/><small>lib/supabase/env.ts:1</small>"]
  end
  subgraph g10["components/auth/SignOutButton.tsx"]
    n10["SignOutButton<br/><small>components/auth/SignOutButton.tsx:4</small>"]
  end
  subgraph g11["components/achievements/useEarned.ts"]
    n11["useEarned<br/><small>components/achievements/useEarned.ts:21</small>"]
    n27["parse<br/><small>components/achievements/useEarned.ts:6</small>"]
  end
  subgraph g12["components/layout/useMenu.ts"]
    n13["useMenu<br/><small>components/layout/useMenu.ts:10</small>"]
  end
  subgraph g13["lib/useColorMode.ts"]
    n14["useModePreference<br/><small>lib/useColorMode.ts:79</small>"]
    n18["useColorMode<br/><small>lib/useColorMode.ts:74</small>"]
    n19["useCustomTheme<br/><small>lib/useColorMode.ts:108</small>"]
    n20["useThemePreference<br/><small>lib/useColorMode.ts:91</small>"]
    n29["emit<br/><small>lib/useColorMode.ts:56</small>"]
    n30["resolve<br/><small>lib/useColorMode.ts:52</small>"]
    n34["injectCustomCss<br/><small>lib/useColorMode.ts:39</small>"]
    n46["darkQuery<br/><small>lib/useColorMode.ts:12</small>"]
  end
  subgraph g14["components/layout/MoreNavItem.tsx"]
    n17["MoreNavItem<br/><small>components/layout/MoreNavItem.tsx:47</small>"]
    n31["MoreNavItem.isCurrent<br/><small>components/layout/MoreNavItem.tsx:53</small>"]
    n47["MoreNavItem.matches<br/><small>components/layout/MoreNavItem.tsx:52</small>"]
  end
  subgraph g15["components/meetups/PhotoPurge.tsx"]
    n21["PhotoPurge<br/><small>components/meetups/PhotoPurge.tsx:16</small>"]
  end
  subgraph g16["lib/notifications.ts"]
    n22["countUnreadNotifications<br/><small>lib/notifications.ts:70</small>"]
    n23["materializeReminders<br/><small>lib/notifications.ts:107</small>"]
    n39["databaseError<br/><small>lib/notifications.ts:47</small>"]
    n40["notificationClient<br/><small>lib/notifications.ts:31</small>"]
    n54["diagnostic<br/><small>lib/notifications.ts:41</small>"]
  end
  subgraph g17["lib/supabase/server.ts"]
    n26["createClient<br/><small>lib/supabase/server.ts:5</small>"]
  end
  subgraph g18["components/achievements/earn.ts"]
    n28["earn<br/><small>components/achievements/earn.ts:45</small>"]
    n43["announceAchievement<br/><small>components/achievements/earn.ts:71</small>"]
    n44["readStore<br/><small>components/achievements/earn.ts:11</small>"]
    n45["writeStore<br/><small>components/achievements/earn.ts:19</small>"]
  end
  subgraph g19["lib/custom-theme.ts"]
    n32["buildCustomTheme<br/><small>lib/custom-theme.ts:128</small>"]
    n33["customThemeCss<br/><small>lib/custom-theme.ts:147</small>"]
    n48["buildCustomTheme.changed<br/><small>lib/custom-theme.ts:131</small>"]
    n49["buildPalette<br/><small>lib/custom-theme.ts:94</small>"]
    n59["brandPair<br/><small>lib/custom-theme.ts:84</small>"]
    n60["buildPalette.bg<br/><small>lib/custom-theme.ts:99</small>"]
    n61["buildPalette.text<br/><small>lib/custom-theme.ts:105</small>"]
    n62["ensureContrast<br/><small>lib/custom-theme.ts:75</small>"]
    n63["mix<br/><small>lib/custom-theme.ts:40</small>"]
    n64["shiftLightness<br/><small>lib/custom-theme.ts:68</small>"]
  end
  subgraph g20["app/creators/actions.ts"]
    n35["purgeCreatorFilesAction<br/><small>app/creators/actions.ts:158</small>"]
  end
  subgraph g21["app/marketplace/actions.ts"]
    n36["purgeListingPhotosAction<br/><small>app/marketplace/actions.ts:107</small>"]
  end
  subgraph g22["app/meetups/[id]/photo-actions.ts"]
    n37["purgePhotosAction<br/><small>app/meetups/[id]/photo-actions.ts:37</small>"]
  end
  subgraph g23["components/trends/actions.ts"]
    n38["purgeTrendImagesAction<br/><small>components/trends/actions.ts:49</small>"]
  end
  subgraph g24["lib/achievement-catalog.ts"]
    n41["isAchievementId<br/><small>lib/achievement-catalog.ts:82</small>"]
  end
  subgraph g25["app/achievements/actions.ts"]
    n42["earnAchievement<br/><small>app/achievements/actions.ts:7</small>"]
  end
  subgraph g26["lib/creators.ts"]
    n50["purgeMyDeadCreatorWorkFiles<br/><small>lib/creators.ts:235</small>"]
    n65["session<br/><small>lib/creators.ts:49</small>"]
  end
  subgraph g27["lib/marketplace.ts"]
    n51["purgeMyDeadListingPhotos<br/><small>lib/marketplace.ts:166</small>"]
    n66["session<br/><small>lib/marketplace.ts:40</small>"]
  end
  subgraph g28["lib/meetup-photos.ts"]
    n52["purgeMyDeadMeetupPhotos<br/><small>lib/meetup-photos.ts:111</small>"]
    n67["session<br/><small>lib/meetup-photos.ts:28</small>"]
  end
  subgraph g29["lib/trends.ts"]
    n53["purgeMyDeadTrendImages<br/><small>lib/trends.ts:128</small>"]
  end
  subgraph g30["lib/meetups.ts"]
    n55["MockModeError.constructor<br/><small>lib/meetups.ts:20</small>"]
  end
  subgraph g31["lib/achievements.ts"]
    n57["recordAchievement<br/><small>lib/achievements.ts:50</small>"]
  end
  subgraph g32["lib/contrast.ts"]
    n58["contrastRatio<br/><small>lib/contrast.ts:28</small>"]
  end
  n0 --> n1
  n1 --> n2
  n1 --> n3
  n1 --> n4
  n1 --> n5
  n1 --> n6
  n1 --> n7
  n1 --> n8
  n1 --> n9
  n2 --> n10
  n2 --> n9
  n3 --> n11
  n3 --> n12
  n3 --> n13
  n3 --> n14
  n4 --> n15
  n4 --> n16
  n4 --> n17
  n5 --> n18
  n5 --> n19
  n5 --> n14
  n5 --> n20
  n6 --> n21
  n6 --> n22
  n6 --> n23
  n6 --> n9
  n7 --> n24
  n8 --> n25
  n8 --> n26
  n9 --> n25
  n11 --> n27
  n14 --> n28
  n14 --> n29
  n14 --> n30
  n17 --> n31
  n17 --> n13
  n19 --> n32
  n19 --> n33
  n19 --> n29
  n19 --> n34
  n20 --> n28
  n20 --> n29
  n21 --> n35
  n21 --> n36
  n21 --> n37
  n21 --> n38
  n22 --> n39
  n22 --> n40
  n22 --> n9
  n23 --> n39
  n23 --> n40
  n23 --> n9
  n24 --> n9
  n24 --> n26
  n26 --> n25
  n27 --> n41
  n28 --> n42
  n28 --> n43
  n28 --> n44
  n28 --> n45
  n28 --> n41
  n30 --> n46
  n31 --> n47
  n32 --> n48
  n32 --> n49
  n35 --> n50
  n36 --> n51
  n37 --> n52
  n38 --> n53
  n39 --> n54
  n40 --> n55
  n40 --> n56
  n40 --> n9
  n40 --> n26
  n42 --> n41
  n42 --> n57
  n48 --> n58
  n49 --> n59
  n49 --> n60
  n49 --> n61
  n49 --> n62
  n49 --> n63
  n49 --> n64
  n50 --> n65
  n51 --> n66
  n52 --> n67
  n53 --> n9
  n53 --> n26
  n57 --> n9
  n57 --> n26
  n59 --> n58
  n59 --> n62
  n59 --> n64
  n60 --> n63
  n61 --> n62
  n61 --> n63
  n62 --> n64
  n65 --> n9
  n65 --> n26
  n66 --> n9
  n66 --> n26
  n67 --> n9
  n67 --> n26
  t0["+2 more"]:::faint
  n57 -.- t0
  t1["+1 more"]:::faint
  n58 -.- t1
  t2["+1 more"]:::faint
  n62 -.- t2
  t3["+2 more"]:::faint
  n63 -.- t3
  t4["+2 more"]:::faint
  n64 -.- t4
  classDef faint fill:#eee,stroke:#bbb,color:#777
```
