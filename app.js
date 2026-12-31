
const I18N={
 en:{
  // Camping (v7r)
  modeLakes:"Lakes",modeCamping:"Camping",modeSwitchLabel:"Explore lakes or camping",
  campTitle:"Camp near stocked lakes",
  campSub:"Search by park name or by town, or use your location. Each park shows the waters Saskatchewan has stocked around it.",
  campSortLakes:"Most stocked lakes",campParksTitle:"Provincial parks",campParkOne:"park",campParkMany:"parks",
  campParkName:"{name} Provincial Park",
  campWatersN:"{n} stocked waters within {km} km",campWatersOne:"1 stocked water within {km} km",
  campNone:"Saskatchewan hasn't stocked a lake within {km} km since {year}.",
  campNoneSp:"No {species} stocked within {km} km since {year}.",
  campAllParks:"All parks",
  campStockedWithin:"Stocked waters within {km} km",campFromYou:"Distance from you",campYears:"Stocking years counted",
  campBook:"Booking and fees on Sask Parks",campBookHome:"Booking, fees and season: Sask Parks reservations",
  campDirections:"Get directions to the park",
  campAround:"Stocked waters around the park",campFromPark:"from the park",campStocked:"stocked",
  campNote:"Counts come from Saskatchewan's fish stocking records ({built}) and include only waters stocked since {year}. A few are creeks or rivers. Distances are straight lines, not driving distances. This app is not connected with Sask Parks or the Government of Saskatchewan. Check fishing rules, park fees and access before you go.",
  campSample:"Lists {n} provincial park camping areas with drive-in campgrounds. A few parks may be missing.",
  campOsm:"Park and campground locations \u00a9 OpenStreetMap contributors (ODbL).",
  campNearArea:"near {area}",
  campNearTown:"Parks near {town}",campFromTown:"Distance from {town}",
  campLakesWithin:"Lakes within {n} km",
  myParks:"My Parks",campFavAria:"Save this park",
  solFair:"Fair",solGood:"Good",solVeryGood:"Very good",solBest:"Best",
  solMajor:"Major periods",solMinor:"Minor periods",solNone:"None today",solNext7:"Next 7 days",
  solCalPrev:"Previous month",solCalNext:"Next month",
  solCalLeft:"Best days still to come:",solCalBest:"Best days:",solCalRange:"{a} to {b}",solCalNoneLeft:"No more best days this month.",solCalNone:"None",
  solStarsAria:"{n} of 4",solAxis0:"12 AM",solAxis6:"6 AM",solAxis12:"Noon",solAxis18:"6 PM",
  solNote:"Solunar times follow the moon: overhead and underfoot (major), rising and setting (minor). Many anglers plan by them; they are a tradition, not a promise of fish. Worked out on your phone for this lake, so it works with no signal.",
  campHiddenFish:"{n} parks with no {species} stocked within {km} km since {year} are not shown.",
  campHiddenFishOne:"1 park with no {species} stocked within {km} km since {year} is not shown.",
  campNoParkFish:"No park has {species} stocked within {km} km since {year}. Try a wider distance or another fish.",
  lakeCampStays:"Campgrounds and lodging",lakeCampDirections:"Directions",
  lakeCampNone:"Nothing within {n} km is on the map for this area. That means no data, not that there is nowhere to stay.",
  lakeCampOsm:"Campground and lodging locations \u00a9 OpenStreetMap contributors (ODbL). Community-maintained and incomplete: confirm a place is open and taking bookings before you drive.",
  campFeeLabel:"Campsite, per night",
  campFeeNote:"Sask Parks nightly rates for the {season} season: {eco} economy, {non} non-electric, {elec} electric and {full} full service. Booking adds a reservation fee of {res} for each campsite, and a park entry permit is extra ({entry} a day for a vehicle). Checked {checked}.",
  campFeeStale:"Camping fees can change each season. See Sask Parks for current prices.",
  campNoParkName:"No park by that name. Tap Search to look for a town instead.",
  campNoMatch:"No park or town called \u201c{q}\u201d.",
  campNearLakeBtn:"\ud83c\udfd5\ufe0f Camping near this lake",campFind:"Park name or town",
  campNoData:"The park list isn't in this copy of the app.",
  parkSee:"See park",
  parksNearNote:"Straight-line distance. Only parks with drive-in campgrounds are listed. See park shows the stocked waters around it.",
  // Survey / species-presence wording. Three distinct facts — see speciesGap().
  fishPresentHead:"Fish species present",
  fishPresentSub:"Species on record in Saskatchewan's fish atlas for this water.",
  fishPresentSeparate:"Separate from the stocking history below.",
  fishPresentTap:"Tap one for a link to the current rules.",
  // The netting-survey card. It sits next to "Fish species present" and was
  // reading as the same list twice: same lake, overlapping species, no stated
  // difference. Presence is Manitoba's summary of what lives in the waterbody;
  // this is what a crew actually pulled out of the water and counted.
  surveyNone:"No fish survey has been published for this waterbody. That means no data, not an empty lake.",
  surveyForageOnly:"This lake has been surveyed, but the only species recorded were baitfish and forage fish, which this app does not list. That is a record of what the crew netted, not a full picture of the lake.",
  surveyUnidentified:"This lake has been surveyed, but the records are not identified to species — only to a family or genus. There are fish here; Saskatchewan's data does not say which.",
  headForageOnly:"Forage species only",
  headUnidentified:"Not identified to species",
  metaNoSurvey:"No survey data",
  metaForageOnly:"Forage species only",
  metaUnidentified:"Not identified to species",
  speciesRecordedOne:"species recorded",
  speciesRecordedMany:"species recorded",
  maxDepth:"Maximum depth",meanDepth:"Mean depth",surfaceArea:"Surface area",
  waterClarity:"Water clarity",thermalRegime:"Thermal regime",
  // Status and progress lines
  loadingData:"Loading Saskatchewan data…",loadingRecords:"Loading…",searchingSaskatchewan:"Searching Saskatchewan…",
  searchingAllLakes:"Searching all Saskatchewan lakes…",searchingFor:"Searching Saskatchewan for {sp}…",
  loadingZones:"Loading map…",zonesRetry:"Zone boundaries unavailable — retrying",
  zonesUnavailable:"Zone boundaries unavailable",loadingAccess:"Loading Saskatchewan access points…",
  accessUnavailable:"Access-point service unavailable",findingLocation:"Finding your location…",
  locationUnavailable:"Location unavailable",
  contoursOn:"Depth contours on • not for navigation",
  bathyNote:"Government bathymetry • not for navigation",
  // Find Fish mode note
  modeNoteAny:"Searches provincial fish survey records, not just stocking. Most Saskatchewan fish were never stocked.",
  modeNoteStocked:"Only lakes with a stocking record for this species.",
  // Catch log
  catchSpeciesPh:"Species e.g. Walleye",catchLengthPh:"Length cm",catchNotesPh:"Catch notes (optional)",
  tripNotesPh:"Trip notes",enterSpecies:"Enter the fish species.",minimumPh:"e.g. 2000",
  // Result cards
  badgeBestMatch:"Best Match",recordedNotStocked:"Recorded here (not stocked)",
  fishStocked:"fish stocked",kmAway:"km away",records:"records",
  explore:"Explore",nearMe:"Near Me",sections:"Sections",
  plateNote:"Illustration \u2014 not for identification",
  regsStale:"A new Anglers Guide is published each year. Open the current one before you fish.",
  viewCurrentRegs:"View Current FMZ {zone} Regulations",
  checkRegsFor:"Check current FMZ {zone} regulations",
  illustrations:"Fish illustrations",
  clearFiltersOn:"Clear all filters",
  clearFiltersOff:"Clear filters — nothing is set",
  capSettings:"Settings",
  capHelp:"Help",
  accUnnamed:"not named on the map",
  nearestAccess:"Boat launches nearby",
  accPoint:"Boat launch",
  accParking:"parking",
  accAccessible:"accessible",
  accFee:"user fee",
  accNoFee:"no fee",
  accVerified:"last verified {year}",
  accessNoneNearby:"No access point within {km} km appears in Saskatchewan's index. That means no record for this area, not that there is nowhere to launch.",
  accessNotBuilt:"Access-point data has not been built into this copy of the app yet.",
  accessNote:"Locations © OpenStreetMap contributors (ODbL). Mapped by volunteers and far from complete: a lake with none listed may still have a launch. Check locally before towing a boat.",
  offlineNote:"Don’t completely close the app if you are expecting low or no cell reception — it keeps everything you need for the lake ready to go.",
  splashWarning:"Saskatchewan Stocked Lakes. Loading lakes…",
  loadingSub:"Fetching Saskatchewan's stocking records and lake index. Search will be ready in a moment.",
  splashLoading:"Loading Saskatchewan lakes…",
  splashCount:"Loading {n} lakes and rivers",
  emptyWheelsHid:"{n} lakes match your search, but the {what} filter is hiding them.",
  clearThose:"Clear that filter",
  lakeIndexLoading:"Still loading Saskatchewan's full lake index — these results are stocked lakes only for the moment, and will fill in on their own.",
  lakeIndexUnavailable:"Saskatchewan's full lake index has not loaded, so these results are stocked lakes only. It needs a connection the first time. Reconnect and reopen the app to get the rest.",
  onOpening:"When the app opens",
  onOpeningNote:"Your last search is kept on this device. It replays as soon as the app opens; if a distance was set, it narrows again the moment your position arrives.",
  reopenLastSearch:"Reopen my last search",
  startFresh:"Start fresh",
  deleteTrip:"Delete this trip",
  deleteTripAsk:"Delete this trip and its catches?",
  tripDeleted:"Trip deleted.",
  checklistLocked:"This trip has ended, so the checklist is kept as it was.",
  tripAlreadyOpen:"You already have a trip running on this lake — opened it instead.",
  lakeDepth:"Lake depth",
  depthKnown:"Saskatchewan's records give a mean depth of {mean} ft. No maximum depth is published.",
  depthUnknown:"The Saskatchewan data behind this app does not include lake depths.",
  depthNotForNav:"Depth figures vary in age and accuracy and must never be used for navigation.",
  accessNotLoaded:"The access-point list has not loaded. Reload the app — it is bundled, so it does not need a connection.",
  lakeMapLabel:"Map of this lake",
  myLocation:"My Location",
  searchHint:"Four ways to search: by fish species, by lake, by town, or from your location.",
  lakesNearTown:"Lakes near {town}",
  accessDataPending:"The access-point list hasn’t loaded yet, so this search ran without that filter. It will apply automatically once the list arrives.",
  locationOffFallback:"Location is off, so this searched all of Saskatchewan. Turn location on to limit the distance.",
  locationUnavailableFallback:"Your location could not be found, so this searched all of Saskatchewan. Try again outdoors.",
  onboardStatsNote:"What is in the app right now.",
  readyToSearch:"{n} lakes and rivers ready to search",
  searchPromptTitle:"Search {n} Saskatchewan lakes and rivers",
  searchPromptSub:"Search by fish species, lake or town — or tap My Location to search around you.",
  turnOnLocation:"Turn on location",
  turnOnLocationSub:"to show how far each lake is from you",
  emptyFavorites:"No saved lakes yet. Tap ☆ on any lake to keep it here.",
  emptyNeedLocation:"Turn on location to see the lakes closest to you, or search for one by name.",
  emptyNoDataYet:"Stocking data hasn’t loaded yet.",
  emptySearchingProvince:"Searching every lake in Saskatchewan…",
  emptySpeciesNeedsLocation:"Turn on location to search the whole province for this species — a species search needs somewhere to search from.",
  emptyNoMatch:"No lakes match these filters. Try widening the distance or clearing the species.",
  sortDefault:"Best guess",
  editCatch:"Edit this catch",
  saveCatch:"Save changes",
  cancel:"Cancel",
  editingCatch:"Editing a catch",
  editedMark:"edited",
  delete:"Delete",
  deleteCatchAsk:"Delete this catch?",
  catchDeleted:"Catch deleted.",
  catchUpdated:"Catch updated.",
  unitCm:"cm",
  unitIn:"in",
  unitKg:"kg",
  unitLb:"lb",
  units:"Units",
  unitsNote:"Lengths and weights are stored the same way either way, so switching does not change anything you have already logged.",
  metric:"Metric (cm / kg)",
  imperial:"Imperial (in / lb)",
  length:"Length",
  weight:"Weight",
  disposition:"Kept or released",
  released:"Released",
  kept:"Kept",
  catchLog:"Catch log",
  checklist:"Checklist",
  notes:"Notes",
  tripSections:"Trip sections",
  activeTrip:"Active trip",
  completedTrip:"Completed",
  catchOne:"catch",
  catchMany:"catches",
  fmz:"FMZ",
  lakeSnapshot:"Lake snapshot",
  stockedWith:"Stocked",
  latestStocking:"Latest stocking",
  observed:"Observed",
  checkFmzRegs:"Check regulations for FMZ",
  noCatchesYet:"No catches logged yet.",
  noTripsYet:"No fishing trips yet. Open a lake and tap “Start Fishing Trip.”",
  tripEndedNote:"This trip has ended, so no more catches can be added.",
  addCatch:"+ Add catch",
  deleteCatch:"Delete this catch",
  catchSpeciesLabel:"Species",
  choooseSpecies:"Choose a species…",
  otherSpecies:"Other…",
  noSpeciesListNote:"No species are on record for this lake, so type what you caught.",
  saveCatchLocation:"Save current catch location",
  checkEatingAdvice:"Check fish consumption guidance before you eat your catch",
  advLoading:"Consumption-advisory data is loading.",
  advMulti:"",
  advNone:"",
  advVerifyLoc:"",
  advOpenGuide:"Open Saskatchewan's angling information",
  advSpeciesLabel:"Fish species",advLengthLabel:"Fish length (cm)",advLengthPh:"e.g. 42",
  advCheckBtn:"Check Eating Advice",
  advEnterLength:"Enter the fish length in centimetres.",
  advNoRange:"",
  advGeneral:"General population",advSensitive:"Sensitive population",advMeals:"meals/month",advNA:"N/A",
  advCause:"",
  advPlanNote:"",
  advVerifyBtn:"Open Saskatchewan's angling information",
  checklistNote:"Saved with this trip. Add your own items — they stay on this device.",
  addItem:"Add",
  addItemPh:"Add an item…",
  removeItem:"Remove this item",
  uncheckAll:"Uncheck everything",
  saveTripNotes:"Save trip notes",
  notesSaved:"Trip notes saved.",
  endTrip:"End fishing trip",
  chk_licence:"Saskatchewan angling licence",
  chk_rodReel:"Rods and reels",
  chk_tackle:"Tackle box",
  chk_lineHooks:"Spare line and hooks",
  chk_bait:"Bait",
  chk_netPliers:"Landing net and pliers",
  chk_measure:"Tape or measuring board",
  chk_pfd:"Life jackets",
  chk_firstAid:"First aid kit",
  chk_sunProtection:"Sunscreen, hat and sunglasses",
  chk_rainGear:"Rain gear",
  chk_waterFood:"Water and food",
  chk_phonePower:"Phone and power bank",
  chk_floatPlan:"Tell someone where you are going",
  chk_garbageBag:"Bag for your garbage",
  rightsNote:"App, design and text. The government and OpenStreetMap data it uses stay under their own licences.",
  plateAboutNote:"They are shown to help you picture the fish, not to identify one. Several Saskatchewan species are easily confused and their limits differ \u2014 check the official rule before keeping anything.",
  noLakeWithSpecies:"No lake within {r} km has {sp} on record. Try a wider distance — or the species may simply not have been surveyed nearby.",
  noLakesWithin:"No lakes found within {r} km.",
  weatherAlert:"Weather alert",lakeArea:"Lake area",
  findFish:"Find Fish",distance:"Distance",species:"Species",stockingYear:"Stocking year",
  minimumStocked:"Minimum fish stocked",lakeName:"Lake name",sortResults:"Sort results",
  bestMatch:"Best Match",closest:"Closest",recent:"Most recently stocked",quantity:"Most fish stocked",
  findStocked:"Find Fish Near Me",myLakes:"My Lakes",trips:"Trips",overview:"Overview",
  rulesTab:"Rules",
  trackBtn:"Track",recordBtn:"Record",trailsBtn:"Trails",
  trailStartHint:"Tap Record on the map to start laying a trail behind you.",
  trailRecordingHint:"Recording. Move a little and your trail will appear here, ready to name and save.",
  trailReadyToSave:"Name it and save to keep this trail.",
  lakeOne:"lake",lakeMany:"lakes",
  dbLoadErrTitle:"Saskatchewan lake database didn't load.",
  dbLoadErrBody:"Reload the app and try again. Your saved lakes and trips are still on this device.",
  viewOnMap:"View on map",
  noCatchLocation:"No location recorded",
  saveCatchAsSpot:"Mark this spot",
  catchMarked:"Marked on map",
  catchMarkedToast:"Spot saved to this lake",
  stocking:"Stocking",regulations:"Regulations",access:"Access",fishSpecies:"Fish Species",
  depth:"Depth",eatingAdvice:"Eating Advice",weather:"Weather",sportLimit:"Sport limit",
  conservationLimit:"Conservation limit",season:"Season",verify:"Verify Current Saskatchewan Rule",
  weatherTitle:"Weather & Fishing Conditions",refreshAlerts:"Refresh Alerts",
  noAlert:"No active Environment Canada alert was returned for the lake area.",
  checkingAlerts:"Checking Environment Canada alerts\u2026",alertsUnavailable:"Weather alerts unavailable right now",
  stockingRecordsLbl:"Stocking records",stockingLbl:"Stocking",distanceFromYou:"Distance from you",
  fishingDivision:"Fishing division",waterbodyIdLbl:"Waterbody ID",startTripBtn:"Start a fishing trip",
  stockingHistory:"Stocking History",fishingInfo:"Fishing information",
  fishingInfoText:"Stocking records are useful planning information, but fishing seasons, limits and exceptions can change. Check Saskatchewan\u2019s current regulations before fishing.",
  buyLicence:"Buy a Saskatchewan angling licence",getDirections:"Get Directions",privacyPolicy:"Privacy policy",
  trackDenied:"Track needs your location. Turn on Location for Stocked Lakes in this device's Settings.",trackWaiting:"Still looking for your position. Try again with a clear view of the sky.",catchNoLoc:"Catch saved, without a location. Your position was not available.",
  noLocDevice:"This device cannot share a location. Use the search box to find a lake by name.",yourLocation:"Your location",storageFull:"There is no room left to save on this device. Free up some space, or your last change may be lost.",
  backupFailed:"The backup could not be saved. Try again, or free up some space on the device.",backupSaved:"Saved a backup of your trips, catches, saved lakes, spots and trails.",
  restoreDone:"Restored your backup.",restoreBad:"That file is not a Stocked Lakes backup. Choose the .json file you exported.",
  restoreAsk:"Replace what is on this device?",restoreBody:"The trips, saved lakes, spots, trails and parks on this device will be replaced by the ones in the backup. You cannot undo this.",
  restoreHas:"In the backup: trips {t}, saved lakes {l}, spots {s}.",restoreHere:"On this device: trips {t}, saved lakes {l}, spots {s}.",restoreYes:"Replace with the backup",
  dbLoadToast:"Saskatchewan lake database didn't load. Reload the app.",
  tdTitle:"Today",tdCalm:"No wind",tdChance:"{n} chance of rain or snow",tdSun:"Sun up, sun down",tdSolunar:"Solunar rating",tdNoAlert:"No weather alerts for this area",
  tdWeather:"Hourly and 7-day weather",tdTimes:"Fishing times",tdBest:"Best days",tdSky:"Sun and moon times",
  tdNow:"Now: {t}",tdNext:"Next: {t}",tdNextDay:"Next: {t}",tdNoneLeft:"None left today",tdTradition:"Solunar ratings follow the moon. They are a tradition, not a promise of fish.",
  wxLoading:"Getting the Environment Canada forecast\u2026",wxUnavailable:"Forecast unavailable right now. It needs a signal the first time you open a lake.",
  wxChecking:"Checking for a newer forecast. This one was saved {when}.",wxNoSignal:"Could not reach Environment Canada. This forecast was saved {when}, so it may have changed.",wxTodayAt:"today at {t}",
  wxFrom:"Forecast for {town}, {km} km from this lake.",wxFar:"That is a long way off, so the lake may be different.",wxUpdated:"Updated {t}",
  wxFeels:"Feels like {n}",wxForecastFor:"Forecast for {t}",wxWind:"Wind",wxGusts:"gusts {n}",wxCalm:"Calm",wxPrecip:"Rain or snow",wxChanceAt:"chance at {t}",
  wxPressure:"Pressure",wxRising:"rising",wxFalling:"falling",wxSteady:"steady",wxNotMeasured:"not reported here",
  wxNext24:"Next 24 hours",wxHours:"Hour by hour",wxHoursKey:"Swipe for more hours. Blue is the chance of rain or snow; the arrow shows where the wind is blowing, in km/h.",
  wxNextDays:"Next days",wxToday:"Today",wxTonight:"Tonight",wxLikely:"likely",wxDaysKey:"High, low, chance of rain or snow (day or night), wind in km/h. A blank means Environment Canada gives no number for that day.",
  wxRefresh:"Refresh weather",wxSource:"Data Source: Environment and Climate Change Canada.",wxNote:"Saskatchewan Stocked Lakes does not claim to predict whether fish will bite. Weather is trip-planning information only.",
  language:"Language",english:"English",french:"Français",viewLake:"View Lake →",
  matchingStocked:"Matching fish stocked",mostRecent:"Most recent stocking",
  specialRule:"Special lake rule",officialRequired:"Official Saskatchewan rule required",
  tagline:"Find stocked lakes. Know the rules. Plan the trip.",
  help:"Help",about:"About",startExploring:"Start Exploring",
  onboardTitle:"Find your next Saskatchewan fishing lake",
  onboardText:"Search by distance, species and stocking history, then check the weather and maps before you go.",
  onboard1:"Choose a distance and species",onboard2:"Compare stocked lakes",onboard3:"Open a lake and verify the current rules",
  helpTitle:"Help & About",helpFind:"Find Fish",helpFindText:"Use your location, distance, species, stocking year and quantity filters to find stocked lakes.",
  helpRules:"Regulations",helpRulesText:"This app does not show Saskatchewan catch limits, seasons or size restrictions. Saskatchewan sets general limits by management zone and special regulations for named waters, and publishes both in the Anglers Guide. Rather than guess a limit, the app links you to the province's own pages. Where the province's data lists a special regulation for a water, its sheet says so.",
  helpTrips:"Trips & catches",helpTripsText:"Trip notes and catch logs are stored on this device. Save a backup below before you reset or change devices.",
  helpWeather:"Weather",helpWeatherText:"Weather forecasts and alerts come from Environment and Climate Change Canada. Weather information is for trip planning and safety, not a bite prediction.",
  privacy:"Privacy",privacyText:"Location is requested only when you use a location feature, and is never sent to us. The map loads tiles for the area on screen; there is no account, so that request is not tied to your name. Your most recent position is kept on this device for two weeks so distances still show next time. Trips and catches stay on this device.",
  dataSources:"Government data sources",disclaimer:"Not an official Government of Saskatchewan app.",
  yourData:"Your data",yourDataText:"Trips, catches and saved lakes stay on this device. Save a backup before you change or reset your device.",
  exportData:"Save a backup",importData:"Restore a backup",
  textSize:"Text size",textSizeNote:"Larger text throughout the app. Useful in bright sun or on the water.",
  sizePreview:"Brook Trout • stocked 2025 • 4,200 fish",
  location:"Location",locationNote:"Used on this device to sort lakes by distance. Never sent anywhere.",
  useLocation:"Use my location",
  appLink:"App link",appLinkNote:"Share Saskatchewan Stocked Lakes with someone.",
  copyLink:"Copy link",shareApp:"Share",linkCopied:"Link copied.",
  heroTitle:"Find your next fishing spot",searchPh:"Lake, town or species",search:"Search",
  statLakesLbl:"Stocked lakes",statRecordsLbl:"Stocking records",statSpeciesLbl:"Species",statLatestLbl:"Latest year",
  recentlyStocked:"Recently Stocked",recentlyStockedSub:"Newest records first",
  recentNear:"Recent Near Me",recentNearSub:"Newest stocked lakes close to you",
  regs2026:"Fishing Regulations",regs2026Sub:"Saskatchewan Anglers Guide",
  sunrise:"Sunrise",
  sunset:"Sunset",
  moon:"Moon",
  moonNew:"New",
  moonWaxCres:"Waxing crescent",
  moonFirst:"First quarter",
  moonWaxGib:"Waxing gibbous",
  moonFull:"Full",
  moonWanGib:"Waning gibbous",
  moonLast:"Last quarter",
  moonWanCres:"Waning crescent",
  shareLake:"Share this lake",
  shareCopied:"Link copied \u2713",
  shareFail:"Could not share \u2014 copy the link from the address bar",
  stockedWord:"Stocked",
  notStockedLine:"Not a stocked lake. Fish here are wild or from stocking too old to be on record.",
  regsThisLake:"Limits & seasons",
  regsGuideTag:"Saskatchewan Anglers Guide",
  regsNoNumbers:"This app does not show a catch limit, season or size restriction for this water. Saskatchewan sets general limits by management zone and special regulations for named waters, and they change. Rather than show a number that might be wrong, the app sends you to the province's own pages.",
  regsOpenGuide:"Saskatchewan angling page and Anglers Guide",
  regsStamp:"Saskatchewan Anglers Guide • a new guide is published each year",
  regsSpecial:"Saskatchewan's fisheries data lists a special regulation for this water. Read its entry in the Anglers Guide before you fish — the general limits may not be the ones that apply here.",regsSpecialBtn:"Special regulations by water",regsLimitsBtn:"Season dates and general limits",
  advMbNote:"This app shows no fish consumption advice for this water. Look up the current guidance on eating wild-caught fish in Saskatchewan before you eat your catch.",
  fishOnlineSub:"Provincial fisheries information",fishOnlineSub2:"Provincial fisheries information",
  lakesNearYou:"Lakes near you",sortedByDrive:"Sorted by how far you'd have to drive.",within:"Within",
  myLakesSub:"Lakes and parks you've saved. Tap \u2606 on any lake or park to keep it here.",filterSavedPh:"Filter your saved lakes",
  planTitle:"Plan a trip",planChange:"Change trip",planSub:"Pick your dates and how far you’ll go.",planFrom:"Leaving from",planFromPh:"Type a town",planFromMe:"My location, or type a town",planGotMe:"Using your location.",planNoLoc:"Could not get your location. Type a town instead.",planStart:"First day",planEnd:"Last day",planFar:"How far",planFish:"Fish",planLaunchTick:"Boat launch close by",planCampTick:"Camping close by",planGo:"Find lakes",planWait:"Still loading the lakes. Try again in a moment.",planPast:"Those dates have passed. Pick new ones.",planOrder:"The last day is before the first day.",planLong:"A trip can be up to {n} days.",planNoTown:"No town called “{q}” was found. Check the spelling.",planRange:"{a} to {b}",planRangeMonth:"{m} {a} to {b}",planNear:", near {town}",planNearMe:", near you",planBest:"Best fishing days on your trip",planMoon:"Stars follow the moon. They are a tradition, not a promise of fish.",planLakes:"Lakes for this trip",planLakeOne:"lake",planLakeMany:"lakes",planOfTown:"{d} of {town}",planOfMe:"{d} of you",planStocked:"{n} stocked in {y}",planLaunch:"Boat launch",planLaunchKm:"Boat launch {d} away",planNoLaunch:"No boat launch listed within {n} km",planNoCamp:"No camping listed within {n} km",planSee:"See lake",planAddLake:"Add to trip",planIn:"In my trip",planFull:"A trip can hold up to {n} lakes.",planNone:"No stocked lakes fit. Try a longer distance, another fish, or untick a box.",planMore:"Show {n} more lakes",planLines:"Distances are straight lines. The road is longer. “Close by” means a launch within {a} km or camping within {b} km. That launch may be on a different water, so check before you go.",planAway:"Also in your trip (tap to take out)",planSaveOne:"Save trip (1 lake)",planSaveN:"Save trip ({n} lakes)",planSaved:"Trip saved.",planNext:"My next trip",planNextMany:"My next trips",planInDays:"In {n} days",planTomorrow:"Tomorrow",planNow:"On now",planOpenPlan:"Open this plan",planWx:"Weather",planWxLater:"Shows up about {n} days before you go",planWxLoading:"Getting the forecast…",planWxNotYet:"The forecast does not reach your dates yet",planWxNone:"No forecast right now. It needs a signal.",planWxSaved:"Saved {when}.",planWxRest:"Later days show up as the date gets closer.",planWxSource:"Data Source: Environment and Climate Change Canada.",planFromLake:"{d} from the lake",planBooking:"Booking",planRules:"Fishing rules: Saskatchewan Anglers Guide",planSeason:"Check that the season is open on your dates",planOpen:"Open",planStartTrip:"Start Fishing Trip",planOpenTrip:"Open my fishing trip",planBring:"What to bring",planBringSub:"Your checklist",planOf:"{a} of {b}",planSoon:"On {d}, a green “Start Fishing Trip” button shows here.",planSend:"Send to a friend",planOffline:"Saved on your phone, so you can open it at the lake with no signal.",planDelete:"Delete plan",planDelAsk:"Delete this plan?",planDeleted:"Plan deleted.",planAnother:"Plan another trip",planPastTitle:"Past plans",planAgain:"Use again",planTextTitle:"Fishing trip:",
  photoAdd:"Add photo",photoAddForm:"📷 Add a photo",photoChange:"Change photo",photoRemove:"Remove photo",photoRemoveSure:"Tap again to remove the photo",photoRemoved:"Photo removed.",photoShare:"Share picture",photoFriend:"What a friend sees",photoLake:"Show the lake name",photoLakeNote:"Off unless you turn it on, so your spot stays yours. Photos stay on your phone.",photoDone:"Close",photoSaved:"Photo saved.",photoSaveFail:"The photo could not be saved. Your catch is safe.",photoBad:"The app could not read that picture. Try another one.",photoGone:"This photo is not on this device.",photoAlt:"Photo of your {fish}",photoChosen:"The photo you picked",photoDownloaded:"Picture saved to your downloads.",photoShareFail:"Could not share the picture.",
  tripsCatches:"Trips & catches",logbookSub:"Your logbook, stored on this device.",
  findFishHead:"\uD83D\uDD0E Find Fish",findFishSub:"Find which lakes hold a species, near you.",
  modeAny:"Anywhere the fish are",modeStocked:"Stocked lakes only",
  anySpecies:"Any species",anyYear:"Any year",optionalLakePh:"Optional lake name",
  onlyAccess:"Only lakes with a nearby fishing access point",reset:"Reset",
  allSpecies:"All species",allYears:"All years",anyDistance:"Any distance",clear:"Clear",
  includeUnstocked:"Include lakes that aren't stocked",filtersChanged:"Filters changed \u2014 tap Search to apply.",
  showAccess:"Show fishing access points",showFMZ:"Show Fisheries Management Zones",
  showDepth:"Show lake depth contours",accessStatus:"Boat launches \u2022 shore access \u2022 docks/piers",
  depthStatus:"Government bathymetry \u2022 not for navigation",
  lakeMap:"Lake map",baseMap:"Map",baseTopo:"Topo",
  expandMap:"Expand map",closeMap:"Close full screen",
  tilesOffline:"Map tiles unavailable offline \u2014 everything else still works.",tapMarker:"Tap a marker for details",loading:"Loading\u2026",
  baseHint:"Tap Map or Topo to change the view.",
  tilesSlow:"Topo pulls live map imagery and can take a moment to load, especially the first time.",
  findMe:"Find me",
  goToMap:"Go To Map",
  trailOn:"Trail: On",
  trailOff:"Trail: Off",
  clearTrail:"Clear",
  spotsTitle:"Fishing Spots",
  spotsBtn:"My Spots",
  spotsNav:"My Spots",
  spotsNavTitle:"My Fishing Spots",
  spotSearchPh:"Search spots or lakes",
  spotOne:"spot",
  spotMany:"spots",
  spotUnfiled:"Unfiled",
  saveChanges:"Save",
  deleteSpot:"Delete",
  noSpotsAnywhere:"No spots yet. Open a lake, then press and hold the map, or use + New Spot.",
  noSpotsMatch:"No spots match.",
  allSpots:"All",
  noSpotsInCategory:"No spots in this colour yet.",
  openLakeFirst:"Open a lake first \u2014 fishing spots are saved per lake.",
  tapMapForSpot:"Tap the map to mark a spot.",
  hide:"Hide",
  show:"Show",
  newSpot:"New Spot",
  
  spotNamePh:"Spot name",
  saveSpot:"Save spot",
  spotsFull:"Spot list is full (50)",
  noSpots:"No spots yet. Tap + New Spot to mark the map centre, or press and hold anywhere on the map.",
  trailsTitle:"Trails",
  currentTrail:"Current trail",
  saveTrail:"Save trail",
  trailNamePh:"Trail name",
  tapAgain:"Tap again",
  showTrail:"Show",
  hideTrail:"Hide",
  noTrails:"No trails yet. Turn on Track and Trail, and your path will be recorded here.",
  trailsFull:"Trail list is full (30). Delete one to save another.",
  dayLen:"Day length",dayLonger:"{n} min longer than yesterday",dayShorter:"{n} min shorter than yesterday",daySame:"Same as yesterday",
  moonrise:"Moonrise",moonset:"Moonset",moonTomorrow:"tomorrow",moonLitPct:"{n}% lit",
  trackingOn:"Track: On",
  trackingOff:"Track: Off",
  officialSources:"Official Saskatchewan sources",
  regsSummaryNote:"This app does not reproduce Saskatchewan\u2019s catch limits or seasons. These are the authoritative sources \u2014 open them before you fish.",
  regsSummaryTitle:"Saskatchewan Anglers Guide",regsSummarySub:"Seasons, limits and special regulations",
  licences:"Fishing licences",licencesSub:"Buy or renew a Saskatchewan angling licence",
  eatingGuide:"Eating fish caught in Saskatchewan",eatingGuideSub:"Provincial angling information",
  ecWeather:"Environment Canada weather",ecWeatherSub:"Forecasts and marine warnings",
  openData:"Saskatchewan GeoHub",openDataSub:"The datasets behind this app",
  footerSources:"Stocking, water and species data: Saskatchewan Ministry of Environment. Place names: Natural Resources Canada. Weather and alerts: Environment and Climate Change Canada.",
  footerDisclaimer:"Not an official Government of Saskatchewan application. Always confirm the current regulations before you fish.",
  noSpeciesRecorded:"No species recorded",notStocked:"Not stocked",emptyHidden:"Not shown: {n} with no stocking, species or special rule on record.",emptyShow:"Show",emptyShown:"Included: {n} with no stocking, species or special rule on record.",emptyHide:"Hide",speciesUnavailable:"Species unavailable",
  exploreStocked:"Explore Saskatchewan lakes",stockedNearMe:"Stocked lakes near me",recentWithin100:"Recently stocked within 100 km",
  myFishingTrips:"My Fishing Trips",tripsCount:"trips",
  settings:"Settings",helpAbout:"Help and about",withinKm:"Within {n} km",
  regsEnglishNote:"The linked Saskatchewan pages are in English.",
  stockingData:"Stocking data",
  stockingDataNote:"Bundled with the app, so it opens without a network. Newer records arrive with app updates.",
  checkStockings:"Check for new stockings",checkingStockings:"Checking…",
  asOf:"Saskatchewan stocking data as of",liveData:"Saskatchewan stocking data, loaded live."
 },
 fr:{
  // Camping (v7r)
  modeLakes:"Lacs",modeCamping:"Camping",modeSwitchLabel:"Explorer les lacs ou le camping",
  campTitle:"Camper pr\u00e8s de lacs ensemenc\u00e9s",
  campSub:"Cherchez par nom de parc ou par ville, ou utilisez votre position. Chaque parc indique les plans d\u2019eau ensemenc\u00e9s aux alentours.",
  campSortLakes:"Le plus de lacs ensemenc\u00e9s",campParksTitle:"Parcs provinciaux",campParkOne:"parc",campParkMany:"parcs",
  campParkName:"Parc provincial {name}",
  campWatersN:"{n} plans d\u2019eau ensemenc\u00e9s \u00e0 moins de {km} km",campWatersOne:"1 plan d\u2019eau ensemenc\u00e9 \u00e0 moins de {km} km",
  campNone:"La Saskatchewan n\u2019a ensemenc\u00e9 aucun lac \u00e0 moins de {km} km depuis {year}.",
  campNoneSp:"Aucun ensemencement de {species} \u00e0 moins de {km} km depuis {year}.",
  campAllParks:"Tous les parcs",
  campStockedWithin:"Plans d\u2019eau ensemenc\u00e9s \u00e0 moins de {km} km",campFromYou:"Distance de vous",campYears:"Ann\u00e9es d\u2019ensemencement compt\u00e9es",
  campBook:"R\u00e9servations et tarifs sur Sask Parks",campBookHome:"R\u00e9servations, tarifs et saison : Sask Parks",
  campDirections:"Itin\u00e9raire vers le parc",
  campAround:"Plans d\u2019eau ensemenc\u00e9s autour du parc",campFromPark:"du parc",campStocked:"ensemenc\u00e9s",
  campNote:"Les nombres proviennent des registres d\u2019ensemencement de la Saskatchewan ({built}) et ne comptent que les plans d\u2019eau ensemenc\u00e9s depuis {year}. Quelques-uns sont des ruisseaux ou des rivi\u00e8res. Les distances sont \u00e0 vol d\u2019oiseau, pas des distances routi\u00e8res. Cette application n\u2019est pas associ\u00e9e \u00e0 Sask Parks ni au gouvernement de la Saskatchewan. V\u00e9rifiez les r\u00e8glements de p\u00eache, les tarifs du parc et l\u2019acc\u00e8s avant de partir.",
  campSample:"Compte {n} secteurs de camping de parcs provinciaux accessibles en voiture. Quelques parcs peuvent manquer.",
  campOsm:"Emplacements des parcs et des terrains de camping \u00a9 les contributeurs d\u2019OpenStreetMap (ODbL).",
  campNearArea:"pr\u00e8s de {area}",
  campNearTown:"Parcs pr\u00e8s de {town}",campFromTown:"Distance de {town}",
  campLakesWithin:"Lacs \u00e0 moins de {n} km",
  myParks:"Mes parcs",campFavAria:"Enregistrer ce parc",
  solFair:"Moyen",solGood:"Bon",solVeryGood:"Tr\u00e8s bon",solBest:"Excellent",
  solMajor:"P\u00e9riodes majeures",solMinor:"P\u00e9riodes mineures",solNone:"Aucune aujourd\u2019hui",solNext7:"Les 7 prochains jours",
  solCalPrev:"Mois pr\u00e9c\u00e9dent",solCalNext:"Mois suivant",
  solCalLeft:"Meilleurs jours \u00e0 venir\u00a0:",solCalBest:"Meilleurs jours\u00a0:",solCalRange:"{a} au {b}",solCalNoneLeft:"Plus de meilleurs jours ce mois-ci.",solCalNone:"Aucune",
  solStarsAria:"{n} sur 4",solAxis0:"0\u00a0h",solAxis6:"6\u00a0h",solAxis12:"Midi",solAxis18:"18\u00a0h",
  solNote:"Les p\u00e9riodes solunaires suivent la lune\u00a0: au z\u00e9nith et \u00e0 l\u2019oppos\u00e9 (majeures), \u00e0 son lever et \u00e0 son coucher (mineures). Bien des p\u00eacheurs s\u2019y fient; c\u2019est une tradition, pas une promesse de prises. Calcul\u00e9es sur votre t\u00e9l\u00e9phone pour ce lac, donc disponibles sans signal.",
  campHiddenFish:"{n} parcs sans ensemencement de {species} \u00e0 moins de {km} km depuis {year} ne sont pas affich\u00e9s.",
  campHiddenFishOne:"1 parc sans ensemencement de {species} \u00e0 moins de {km} km depuis {year} n\u2019est pas affich\u00e9.",
  campNoParkFish:"Aucun parc n\u2019a d\u2019ensemencement de {species} \u00e0 moins de {km} km depuis {year}. Essayez une distance plus grande ou un autre poisson.",
  lakeCampStays:"Campings et h\u00e9bergement",lakeCampDirections:"Itin\u00e9raire",
  lakeCampNone:"Rien \u00e0 moins de {n} km ne figure sur la carte pour ce secteur. Cela signifie une absence de donn\u00e9es, pas qu\u2019il n\u2019y a nulle part o\u00f9 loger.",
  lakeCampOsm:"Emplacements des campings et de l\u2019h\u00e9bergement \u00a9 les contributeurs d\u2019OpenStreetMap (ODbL). Donn\u00e9es communautaires et incompl\u00e8tes : v\u00e9rifiez qu\u2019un \u00e9tablissement est ouvert et accepte les r\u00e9servations avant de partir.",
  campFeeLabel:"Emplacement, par nuit",
  campFeeNote:"Tarifs par nuit de Sask Parks pour la saison {season} : {eco} (\u00e9conomique), {non} (sans \u00e9lectricit\u00e9), {elec} (avec \u00e9lectricit\u00e9) et {full} (tous services). La r\u00e9servation ajoute des frais de {res} par emplacement, et le permis d\u2019entr\u00e9e au parc est en sus ({entry} par jour pour un v\u00e9hicule). V\u00e9rifi\u00e9 le {checked}.",
  campFeeStale:"Les tarifs de camping peuvent changer chaque saison. Consultez Sask Parks pour les prix actuels.",
  campNoParkName:"Aucun parc de ce nom. Touchez Rechercher pour chercher une ville.",
  campNoMatch:"Aucun parc ni ville du nom de \u00ab {q} \u00bb.",
  campNearLakeBtn:"\ud83c\udfd5\ufe0f Camping pr\u00e8s de ce lac",campFind:"Nom du parc ou ville",
  campNoData:"La liste des parcs n\u2019est pas incluse dans cette copie de l\u2019application.",
  parkSee:"Voir le parc",
  parksNearNote:"Distance \u00e0 vol d\u2019oiseau. Seuls les parcs avec terrains de camping accessibles en voiture sont r\u00e9pertori\u00e9s. Voir le parc affiche les plans d\u2019eau ensemenc\u00e9s aux alentours.",
  // Formulation des relev\u00e9s d'esp\u00e8ces \u2014 trois faits distincts, voir speciesGap().
  fishPresentHead:"Esp\u00e8ces de poissons pr\u00e9sentes",
  fishPresentSub:"Espèces répertoriées dans l’atlas des poissons de la Saskatchewan pour ce plan d’eau.",
  fishPresentSeparate:"Distinct de l'historique d'ensemencement ci-dessous.",
  fishPresentTap:"Touchez une esp\u00e8ce pour un lien vers les r\u00e8gles en vigueur.",
  surveyNone:"Aucun relev\u00e9 de poissons n'a \u00e9t\u00e9 publi\u00e9 pour ce plan d'eau. Cela signifie qu'il n'y a pas de donn\u00e9es, et non que le lac est vide.",
  surveyForageOnly:"Ce lac a fait l'objet d'un relev\u00e9, mais les seules esp\u00e8ces r\u00e9pertori\u00e9es \u00e9taient des poissons-app\u00e2ts et des poissons fourrages, que cette application ne r\u00e9pertorie pas. Il s'agit du relev\u00e9 des captures de l'\u00e9quipe, et non d'un portrait complet du lac.",
  surveyUnidentified:"Ce lac a fait l'objet d'un relev\u00e9, mais les donn\u00e9es ne pr\u00e9cisent pas l'esp\u00e8ce \u2014 seulement la famille ou le genre. Il y a des poissons ici; les donn\u00e9es de la Saskatchewan ne disent pas lesquels.",
  headForageOnly:"Poissons fourrages seulement",
  headUnidentified:"Esp\u00e8ce non pr\u00e9cis\u00e9e",
  metaNoSurvey:"Aucun relev\u00e9",
  metaForageOnly:"Poissons fourrages seulement",
  metaUnidentified:"Esp\u00e8ce non pr\u00e9cis\u00e9e",
  speciesRecordedOne:"esp\u00e8ce r\u00e9pertori\u00e9e",
  speciesRecordedMany:"esp\u00e8ces r\u00e9pertori\u00e9es",
  maxDepth:"Profondeur maximale",meanDepth:"Profondeur moyenne",surfaceArea:"Superficie",
  waterClarity:"Transparence de l'eau",thermalRegime:"R\u00e9gime thermique",
  // Lignes d'\u00e9tat et de progression
  loadingData:"Chargement des donn\u00e9es de la Saskatchewan\u2026",loadingRecords:"Chargement\u2026",
  searchingSaskatchewan:"Recherche en Saskatchewan\u2026",
  searchingAllLakes:"Recherche dans tous les lacs de la Saskatchewan\u2026",searchingFor:"Recherche de {sp} en Saskatchewan\u2026",
  loadingZones:"Chargement de la carte\u2026",zonesRetry:"Limites de zone non disponibles \u2014 nouvelle tentative",
  zonesUnavailable:"Limites de zone non disponibles",loadingAccess:"Chargement des points d'acc\u00e8s de la Saskatchewan\u2026",
  accessUnavailable:"Service des points d'acc\u00e8s non disponible",findingLocation:"Localisation en cours\u2026",
  locationUnavailable:"Position non disponible",
  contoursOn:"Courbes de profondeur activ\u00e9es \u2022 ne pas utiliser pour la navigation",
  bathyNote:"Bathym\u00e9trie gouvernementale \u2022 ne pas utiliser pour la navigation",
  // Note du mode Trouver du poisson
  modeNoteAny:"Recherche dans les relev\u00e9s provinciaux de poissons, pas seulement l'ensemencement. La plupart des poissons de la Saskatchewan n'ont jamais \u00e9t\u00e9 ensemenc\u00e9s.",
  modeNoteStocked:"Seuls les lacs ayant un registre d'ensemencement pour cette esp\u00e8ce.",
  // Journal de p\u00eache
  catchSpeciesPh:"Esp\u00e8ce, p. ex. dor\u00e9 jaune",catchLengthPh:"Longueur cm",catchNotesPh:"Notes sur la capture (facultatif)",
  tripNotesPh:"Notes de sortie",enterSpecies:"Entrez l'esp\u00e8ce de poisson.",minimumPh:"p. ex. 2000",
  // Fiches de r\u00e9sultats
  badgeBestMatch:"Meilleure correspondance",recordedNotStocked:"R\u00e9pertori\u00e9 ici (non ensemenc\u00e9)",
  fishStocked:"poissons ensemenc\u00e9s",kmAway:"km",records:"enregistrements",
  explore:"Explorer",nearMe:"Pr\u00e8s de moi",sections:"Sections",
  plateNote:"Illustration \u2014 non destin\u00e9e \u00e0 l'identification",
  regsStale:"Un nouveau guide de pêche paraît chaque année. Consultez le guide en vigueur avant de pêcher.",
  viewCurrentRegs:"Voir les règlements actuels de la ZGP {zone}",
  checkRegsFor:"Vérifiez les règlements actuels de la ZGP {zone}",
  illustrations:"Illustrations de poissons",
  clearFiltersOn:"Effacer tous les filtres",
  clearFiltersOff:"Effacer les filtres — aucun filtre actif",
  capSettings:"Réglages",
  capHelp:"Aide",
  accUnnamed:"sans nom sur la carte",
  nearestAccess:"Mises à l’eau à proximité",
  accPoint:"Mise à l’eau",
  accParking:"stationnement",
  accAccessible:"accessible",
  accFee:"frais d’utilisation",
  accNoFee:"sans frais",
  accVerified:"vérifié en {year}",
  accessNoneNearby:"Aucun point d’accès à moins de {km} km ne figure dans l’index de la Saskatchewan. Cela signifie qu’il n’y a aucune donnée pour ce secteur, non qu’il n’y a nulle part où mettre à l’eau.",
  accessNotBuilt:"Les données des points d’accès ne sont pas encore intégrées à cette version de l’application.",
  accessNote:"Emplacements © les contributeurs d’OpenStreetMap (ODbL). Cartographiés par des bénévoles et loin d’être complets : un lac sans mise à l’eau indiquée peut tout de même en avoir une. Vérifiez sur place avant de remorquer un bateau.",
  offlineNote:"Ne fermez pas complètement l’application si vous vous attendez à une réception faible ou nulle — elle garde tout ce qu’il vous faut pour le lac à portée de main.",
  splashWarning:"Saskatchewan Stocked Lakes. Chargement des lacs…",
  loadingSub:"Récupération des données d’ensemencement et de l’index des lacs de la Saskatchewan. La recherche sera prête dans un instant.",
  splashLoading:"Chargement des lacs de la Saskatchewan…",
  splashCount:"Chargement de {n} lacs et rivières…",
  emptyWheelsHid:"{n} lacs correspondent à votre recherche, mais le filtre {what} les masque.",
  clearThose:"Effacer ce filtre",
  lakeIndexLoading:"Chargement de l’index complet des lacs de la Saskatchewan — ces résultats ne comprennent que les lacs ensemencés pour l’instant; ils se compléteront d’eux-mêmes.",
  lakeIndexUnavailable:"L’index complet des lacs de la Saskatchewan n’est pas chargé; ces résultats ne comprennent que les lacs ensemencés. Une connexion est requise la première fois. Reconnectez-vous et rouvrez l’application.",
  onOpening:"À l’ouverture",
  onOpeningNote:"Votre dernière recherche est conservée sur cet appareil. Elle est relancée dès l’ouverture; si une distance était choisie, elle se resserre dès que votre position arrive.",
  reopenLastSearch:"Rouvrir ma dernière recherche",
  startFresh:"Recommencer à zéro",
  deleteTrip:"Supprimer cette sortie",
  deleteTripAsk:"Supprimer cette sortie et ses prises ?",
  tripDeleted:"Sortie supprimée.",
  checklistLocked:"Cette sortie est terminée; la liste est conservée telle quelle.",
  tripAlreadyOpen:"Une sortie est déjà en cours sur ce lac — elle a été ouverte.",
  lakeDepth:"Profondeur du lac",
  depthKnown:"Les relevés de la Saskatchewan indiquent une profondeur moyenne de {mean} pi. Aucune profondeur maximale n’est publiée.",
  depthUnknown:"Les données de la Saskatchewan utilisées par cette application ne comprennent pas la profondeur des lacs.",
  depthNotForNav:"Les profondeurs varient en âge et en précision et ne doivent jamais servir à la navigation.",
  accessNotLoaded:"La liste des accès de pêche de la Saskatchewan n’est pas chargée. Elle exige une connexion et peut donc être indisponible au lac.",
  lakeMapLabel:"Carte de ce lac",
  myLocation:"Ma position",
  searchHint:"Quatre façons de chercher : par espèce de poisson, par lac, par ville, ou à partir de votre position.",
  lakesNearTown:"Lacs près de {town}",
  accessDataPending:"La liste des points d’accès n’est pas encore chargée; la recherche a été faite sans ce filtre. Il s’appliquera automatiquement dès son arrivée.",
  locationOffFallback:"La localisation est désactivée; la recherche a couvert toute la Saskatchewan. Activez-la pour limiter la distance.",
  locationUnavailableFallback:"Votre position est introuvable; la recherche a couvert toute la Saskatchewan. Réessayez à l’extérieur.",
  onboardStatsNote:"Ce que contient l’application en ce moment.",
  readyToSearch:"{n} lacs et rivières prêts à être cherchés",
  searchPromptTitle:"Chercher parmi {n} lacs et rivières de la Saskatchewan",
  searchPromptSub:"Cherchez par espèce, lac ou ville — ou touchez Ma position pour chercher autour de vous.",
  turnOnLocation:"Activer la localisation",
  turnOnLocationSub:"pour afficher la distance de chaque lac",
  emptyFavorites:"Aucun lac enregistré. Touchez ☆ sur un lac pour le garder ici.",
  emptyNeedLocation:"Activez la localisation pour voir les lacs les plus proches, ou cherchez-en un par son nom.",
  emptyNoDataYet:"Les données d’ensemencement ne sont pas encore chargées.",
  emptySearchingProvince:"Recherche dans tous les lacs de la Saskatchewan…",
  emptySpeciesNeedsLocation:"Activez la localisation pour chercher cette espèce dans toute la province — une recherche par espèce doit partir d’un endroit.",
  emptyNoMatch:"Aucun lac ne correspond à ces filtres. Essayez d’élargir la distance ou d’effacer l’espèce.",
  sortDefault:"Au mieux",
  editCatch:"Modifier cette prise",
  saveCatch:"Enregistrer",
  cancel:"Annuler",
  editingCatch:"Modification d’une prise",
  editedMark:"modifiée",
  delete:"Supprimer",
  deleteCatchAsk:"Supprimer cette prise ?",
  catchDeleted:"Prise supprimée.",
  catchUpdated:"Prise mise à jour.",
  unitCm:"cm",
  unitIn:"po",
  unitKg:"kg",
  unitLb:"lb",
  units:"Unités",
  unitsNote:"Les longueurs et les poids sont enregistrés de la même façon dans les deux cas : changer d’unités ne modifie rien de ce que vous avez déjà noté.",
  metric:"Métrique (cm / kg)",
  imperial:"Impérial (po / lb)",
  length:"Longueur",
  weight:"Poids",
  disposition:"Gardé ou remis à l’eau",
  released:"Remis à l’eau",
  kept:"Gardé",
  catchLog:"Journal de pêche",
  checklist:"Liste de vérification",
  notes:"Notes",
  tripSections:"Sections de la sortie",
  activeTrip:"Sortie en cours",
  completedTrip:"Terminée",
  catchOne:"prise",
  catchMany:"prises",
  fmz:"ZPP",
  lakeSnapshot:"Aperçu du lac",
  stockedWith:"Ensemencé",
  latestStocking:"Dernier ensemencement",
  observed:"Observé",
  checkFmzRegs:"Consulter la réglementation de la ZPP",
  noCatchesYet:"Aucune prise enregistrée.",
  noTripsYet:"Aucune sortie de pêche. Ouvrez un lac et touchez « Démarrer une sortie ».",
  tripEndedNote:"Cette sortie est terminée; aucune prise ne peut être ajoutée.",
  addCatch:"+ Ajouter une prise",
  deleteCatch:"Supprimer cette prise",
  catchSpeciesLabel:"Espèce",
  choooseSpecies:"Choisir une espèce…",
  otherSpecies:"Autre…",
  noSpeciesListNote:"Aucune espèce n’est répertoriée pour ce lac; inscrivez votre prise.",
  saveCatchLocation:"Enregistrer la position de la prise",
  checkEatingAdvice:"Consultez les conseils de consommation avant de manger vos prises",
  advLoading:"Les donn\u00e9es sur les avis de consommation se chargent\u2026",
  advMulti:"",
  advNone:"",
  advVerifyLoc:"Utilisez le guide officiel de la Saskatchewan pour v\u00e9rifier l'emplacement.",
  advOpenGuide:"Ouvrir l’information sur la pêche en Saskatchewan",
  advSpeciesLabel:"Esp\u00e8ce de poisson",advLengthLabel:"Longueur du poisson (cm)",advLengthPh:"p. ex. 42",
  advCheckBtn:"V\u00e9rifier les conseils de consommation",
  advEnterLength:"Entrez la longueur du poisson en centim\u00e8tres.",
  advNoRange:"Aucune plage test\u00e9e n'a \u00e9t\u00e9 trouv\u00e9e pour un {sp} de {len} cm \u00e0 cet endroit. Consultez le guide officiel de la Saskatchewan.",
  advGeneral:"Population g\u00e9n\u00e9rale",advSensitive:"Population sensible",advMeals:"repas/mois",advNA:"s.o.",
  advCause:"",
  advPlanNote:"",
  advVerifyBtn:"Ouvrir l’information sur la pêche en Saskatchewan",
  checklistNote:"Enregistrée avec cette sortie. Ajoutez vos propres articles — ils restent sur cet appareil.",
  addItem:"Ajouter",
  addItemPh:"Ajouter un article…",
  removeItem:"Retirer cet article",
  uncheckAll:"Tout décocher",
  saveTripNotes:"Enregistrer les notes",
  notesSaved:"Notes enregistrées.",
  endTrip:"Terminer la sortie",
  chk_licence:"Permis de pêche de la Saskatchewan",
  chk_rodReel:"Cannes et moulinets",
  chk_tackle:"Coffre à pêche",
  chk_lineHooks:"Fil et hameçons de rechange",
  chk_bait:"Appâts",
  chk_netPliers:"Épuisette et pinces",
  chk_measure:"Ruban ou planche à mesurer",
  chk_pfd:"Gilets de sauvetage",
  chk_firstAid:"Trousse de premiers soins",
  chk_sunProtection:"Crème solaire, chapeau et lunettes",
  chk_rainGear:"Vêtements de pluie",
  chk_waterFood:"Eau et nourriture",
  chk_phonePower:"Téléphone et batterie externe",
  chk_floatPlan:"Dire à quelqu’un où vous allez",
  chk_garbageBag:"Sac pour vos déchets",
  rightsNote:"Application, conception et textes. Les donn\u00e9es gouvernementales et OpenStreetMap qu'elle utilise demeurent sous leurs propres licences.",
  plateAboutNote:"Elles vous aident \u00e0 visualiser le poisson, mais ne servent pas \u00e0 l'identifier. Plusieurs esp\u00e8ces de la Saskatchewan se confondent facilement et leurs limites diff\u00e8rent \u2014 v\u00e9rifiez la r\u00e8gle officielle avant de garder une prise.",
  noLakeWithSpecies:"Aucun lac dans un rayon de {r}\u00a0km n'a de {sp} au registre. Essayez une distance plus grande \u2014 ou l'esp\u00e8ce n'a simplement pas fait l'objet d'un relev\u00e9 \u00e0 proximit\u00e9.",
  noLakesWithin:"Aucun lac trouv\u00e9 dans un rayon de {r}\u00a0km.",
  weatherAlert:"Alerte m\u00e9t\u00e9o",lakeArea:"Secteur du lac",
  findFish:"Trouver du poisson",distance:"Distance",species:"Espèce",stockingYear:"Année d'ensemencement",
  minimumStocked:"Nombre minimal de poissons ensemencés",lakeName:"Nom du lac",sortResults:"Trier les résultats",
  bestMatch:"Meilleure correspondance",closest:"Les plus proches",recent:"Ensemencement le plus récent",quantity:"Plus grand nombre ensemencé",
  findStocked:"Trouver du poisson près de moi",myLakes:"Mes lacs",trips:"Sorties",overview:"Aperçu",
  rulesTab:"R\u00e8gles",
  trackBtn:"Suivi",recordBtn:"Enregistrer",trailsBtn:"Parcours",
  trailStartHint:"Touchez Enregistrer sur la carte pour commencer un parcours.",
  trailRecordingHint:"Enregistrement en cours. D\u00e9placez-vous un peu et votre parcours appara\u00eetra ici.",
  trailReadyToSave:"Nommez-le et enregistrez-le pour le conserver.",
  lakeOne:"lac",lakeMany:"lacs",
  dbLoadErrTitle:"La base de donn\u00e9es des lacs de la Saskatchewan n'a pas pu \u00eatre charg\u00e9e.",
  dbLoadErrBody:"Rechargez l'application et r\u00e9essayez. Vos lacs enregistr\u00e9s et vos sorties sont toujours sur cet appareil.",
  viewOnMap:"Voir sur la carte",
  noCatchLocation:"Aucune position enregistr\u00e9e",
  saveCatchAsSpot:"Marquer ce lieu",
  catchMarked:"Marqu\u00e9 sur la carte",
  catchMarkedToast:"Lieu enregistr\u00e9 pour ce lac",
  stocking:"Ensemencement",regulations:"Règlements",access:"Accès",fishSpecies:"Espèces de poissons",
  depth:"Profondeur",eatingAdvice:"Conseils de consommation",weather:"Météo",sportLimit:"Limite sportive",
  conservationLimit:"Limite de conservation",season:"Saison",verify:"Vérifier le règlement actuel de la Saskatchewan",
  weatherTitle:"Météo et conditions de pêche",refreshAlerts:"Actualiser les alertes",
  noAlert:"Aucune alerte active d’Environnement Canada n’a été retournée pour le secteur du lac.",
  checkingAlerts:"V\u00e9rification des alertes d'Environnement Canada\u2026",alertsUnavailable:"Alertes m\u00e9t\u00e9o indisponibles pour le moment",
  stockingRecordsLbl:"Ensemencements consign\u00e9s",stockingLbl:"Ensemencement",distanceFromYou:"Distance de vous",
  fishingDivision:"Division de p\u00eache",waterbodyIdLbl:"Identifiant du plan d'eau",startTripBtn:"Commencer une sortie de p\u00eache",
  stockingHistory:"Historique d'ensemencement",fishingInfo:"Renseignements sur la p\u00eache",
  fishingInfoText:"Les donn\u00e9es d'ensemencement aident \u00e0 planifier, mais les saisons, les limites et les exceptions peuvent changer. V\u00e9rifiez les r\u00e8glements en vigueur en Saskatchewan avant de p\u00eacher.",
  buyLicence:"Acheter un permis de p\u00eache de la Saskatchewan",getDirections:"Itin\u00e9raire",privacyPolicy:"Politique de confidentialit\u00e9",
  trackDenied:"Suivi a besoin de votre position. Activez la localisation pour Stocked Lakes dans les R\u00e9glages de l\u2019appareil.",trackWaiting:"Recherche de votre position en cours. R\u00e9essayez l\u00e0 o\u00f9 le ciel est d\u00e9gag\u00e9.",catchNoLoc:"Prise enregistr\u00e9e, sans position. Votre position n\u2019\u00e9tait pas disponible.",
  noLocDevice:"Cet appareil ne peut pas indiquer sa position. Cherchez un lac par son nom.",yourLocation:"Votre position",storageFull:"Il n\u2019y a plus de place sur cet appareil. Lib\u00e9rez de l\u2019espace, sinon votre dernier changement pourrait \u00eatre perdu.",
  backupFailed:"La sauvegarde n\u2019a pas pu \u00eatre enregistr\u00e9e. R\u00e9essayez ou lib\u00e9rez de l\u2019espace sur l\u2019appareil.",backupSaved:"Sauvegarde de vos sorties, prises, lacs enregistr\u00e9s, lieux et parcours effectu\u00e9e.",
  restoreDone:"Votre sauvegarde est restaur\u00e9e.",restoreBad:"Ce fichier n\u2019est pas une sauvegarde de Stocked Lakes. Choisissez le fichier .json que vous avez export\u00e9.",
  restoreAsk:"Remplacer ce qui est sur cet appareil\u00a0?",restoreBody:"Les sorties, lacs enregistr\u00e9s, lieux, parcours et parcs de cet appareil seront remplac\u00e9s par ceux de la sauvegarde. Cette action est irr\u00e9versible.",
  restoreHas:"Dans la sauvegarde\u00a0: sorties {t}, lacs enregistr\u00e9s {l}, lieux {s}.",restoreHere:"Sur cet appareil\u00a0: sorties {t}, lacs enregistr\u00e9s {l}, lieux {s}.",restoreYes:"Remplacer par la sauvegarde",
  dbLoadToast:"La base de donn\u00e9es des lacs ne s\u2019est pas charg\u00e9e. Rechargez l\u2019application.",
  tdTitle:"Aujourd\u2019hui",tdCalm:"Pas de vent",tdChance:"{n} de probabilit\u00e9 de pluie ou de neige",tdSun:"Lever, coucher",tdSolunar:"Cote solunaire",tdNoAlert:"Aucune alerte m\u00e9t\u00e9o pour ce secteur",
  tdWeather:"M\u00e9t\u00e9o\u00a0: heures et 7 jours",tdTimes:"Heures de p\u00eache",tdBest:"Meilleurs jours",tdSky:"Heures du soleil et de la lune",
  tdNow:"En cours\u00a0: {t}",tdNext:"Prochaine\u00a0: {t}",tdNextDay:"Prochain\u00a0: {t}",tdNoneLeft:"Termin\u00e9 aujourd\u2019hui",tdTradition:"Les cotes solunaires suivent la lune. C\u2019est une tradition, pas une promesse de prises.",
  wxLoading:"Chargement des pr\u00e9visions d'Environnement Canada\u2026",wxUnavailable:"Pr\u00e9visions indisponibles pour le moment. Il faut un signal la premi\u00e8re fois que vous ouvrez un lac.",
  wxChecking:"Recherche de pr\u00e9visions plus r\u00e9centes. Celles-ci ont \u00e9t\u00e9 enregistr\u00e9es {when}.",wxNoSignal:"Impossible de joindre Environnement Canada. Ces pr\u00e9visions ont \u00e9t\u00e9 enregistr\u00e9es {when} et peuvent avoir chang\u00e9.",wxTodayAt:"aujourd'hui \u00e0 {t}",
  wxFrom:"Pr\u00e9visions pour {town}, \u00e0 {km}\u00a0km de ce lac.",wxFar:"C'est assez loin\u00a0: le temps au lac peut \u00eatre diff\u00e9rent.",wxUpdated:"Mise \u00e0 jour\u00a0: {t}",
  wxFeels:"Ressenti {n}",wxForecastFor:"Pr\u00e9vision pour {t}",wxWind:"Vent",wxGusts:"rafales {n}",wxCalm:"Calme",wxPrecip:"Pluie ou neige",wxChanceAt:"probabilit\u00e9 \u00e0 {t}",
  wxPressure:"Pression",wxRising:"\u00e0 la hausse",wxFalling:"\u00e0 la baisse",wxSteady:"stable",wxNotMeasured:"non mesur\u00e9e ici",
  wxNext24:"Prochaines 24 heures",wxHours:"Heure par heure",wxHoursKey:"Faites glisser pour voir la suite. En bleu, la probabilit\u00e9 de pluie ou de neige; la fl\u00e8che montre o\u00f9 souffle le vent, en km/h.",
  wxNextDays:"Prochains jours",wxToday:"Auj.",wxTonight:"Ce soir",wxLikely:"probable",wxDaysKey:"Maximum, minimum, probabilit\u00e9 de pluie ou de neige (jour ou nuit), vent en km/h. Un espace vide signifie qu'Environnement Canada ne donne pas de chiffre pour ce jour.",
  wxRefresh:"Actualiser la m\u00e9t\u00e9o",wxSource:"Source des donn\u00e9es\u00a0: Environnement et Changement climatique Canada.",wxNote:"Saskatchewan Stocked Lakes ne pr\u00e9tend pas pr\u00e9dire si le poisson mordra. La m\u00e9t\u00e9o sert seulement \u00e0 planifier une sortie.",
  language:"Langue",english:"English",french:"Français",viewLake:"Voir le lac →",
  matchingStocked:"Poissons ensemencés correspondants",mostRecent:"Ensemencement le plus récent",
  specialRule:"Règle spéciale pour ce plan d’eau",officialRequired:"Règlement officiel de la Saskatchewan requis",
  tagline:"Trouvez des lacs ensemencés. Connaissez les règles. Planifiez votre sortie.",
  help:"Aide",about:"À propos",startExploring:"Commencer",
  onboardTitle:"Trouvez votre prochain lac de pêche en Saskatchewan",
  onboardText:"Recherchez par distance, espèce et historique d’ensemencement, puis vérifiez la météo et les cartes avant de partir.",
  onboard1:"Choisissez une distance et une espèce",onboard2:"Comparez les lacs ensemencés",onboard3:"Ouvrez un lac et vérifiez les règles actuelles",
  helpTitle:"Aide et à propos",helpFind:"Trouver du poisson",helpFindText:"Utilisez votre position, la distance, l’espèce, l’année et la quantité d’ensemencement pour trouver des lacs.",
  helpRules:"Règlements",helpRulesText:"Cette application n’affiche pas les limites de prises, les saisons ni les restrictions de taille de la Saskatchewan. La province fixe des limites générales par zone de gestion et des règlements spéciaux pour certains plans d’eau, et publie le tout dans son guide de pêche. L’application ne devine aucune limite : elle vous renvoie aux pages de la province. Lorsque les données provinciales signalent un règlement spécial pour un plan d’eau, sa fiche l’indique.",
  helpTrips:"Sorties et prises",helpTripsText:"Les notes de sortie et les prises sont enregistrées sur cet appareil. Enregistrez une copie ci-dessous avant de changer d’appareil.",
  helpWeather:"Météo",helpWeatherText:"Les prévisions et alertes météo proviennent d’Environnement et Changement climatique Canada. Elles servent à la planification et à la sécurité, pas à prédire les prises.",
  privacy:"Confidentialité",privacyText:"La position est demandée seulement lorsque vous utilisez une fonction géolocalisée et ne nous est jamais transmise. La carte charge les tuiles de la zone affichée; il n’y a aucun compte, donc cette demande n’est pas liée à votre nom. Votre position la plus récente est conservée sur cet appareil pendant deux semaines afin que les distances s’affichent à la prochaine ouverture. Les sorties et les prises restent sur cet appareil.",
  dataSources:"Sources de données gouvernementales",disclaimer:"Ceci n’est pas une application officielle du gouvernement de la Saskatchewan.",
  yourData:"Vos données",yourDataText:"Les sorties, les prises et les lacs enregistrés restent sur cet appareil. Enregistrez une copie avant de changer ou de réinitialiser votre appareil.",
  exportData:"Enregistrer une copie",importData:"Restaurer une copie",
  textSize:"Taille du texte",textSizeNote:"Agrandit le texte dans toute l'application. Utile au soleil ou sur l'eau.",
  sizePreview:"Omble de fontaine • ensemencé 2025 • 4 200 poissons",
  location:"Position",locationNote:"Utilisée sur cet appareil pour trier les lacs par distance. Jamais transmise.",
  useLocation:"Utiliser ma position",
  appLink:"Lien de l'application",appLinkNote:"Partagez Saskatchewan Stocked Lakes avec quelqu'un.",
  copyLink:"Copier le lien",shareApp:"Partager",linkCopied:"Lien copié.",
  heroTitle:"Trouvez votre prochain coin de p\u00eache",searchPh:"Lac, ville ou esp\u00e8ce",search:"Rechercher",
  statLakesLbl:"Lacs ensemenc\u00e9s",statRecordsLbl:"Ensemencements",statSpeciesLbl:"Esp\u00e8ces",statLatestLbl:"Derni\u00e8re ann\u00e9e",
  recentlyStocked:"Ensemenc\u00e9s r\u00e9cemment",recentlyStockedSub:"Les plus r\u00e9cents d'abord",
  recentNear:"R\u00e9cents pr\u00e8s de moi",recentNearSub:"Lacs ensemenc\u00e9s r\u00e9cemment, pr\u00e8s de vous",
  regs2026:"R\u00e8glements de p\u00eache",regs2026Sub:"Guide de p\u00eache de la Saskatchewan",
  sunrise:"Lever du soleil",
  sunset:"Coucher du soleil",
  moon:"Lune",
  moonNew:"Nouvelle",
  moonWaxCres:"Premier croissant",
  moonFirst:"Premier quartier",
  moonWaxGib:"Gibb. croissante",
  moonFull:"Pleine",
  moonWanGib:"Gibb. d\u00e9croissante",
  moonLast:"Dernier quartier",
  moonWanCres:"Dernier croissant",
  shareLake:"Partager ce lac",
  shareCopied:"Lien copi\u00e9 \u2713",
  shareFail:"Partage impossible \u2014 copiez le lien depuis la barre d'adresse",
  stockedWord:"Ensemenc\u00e9",
  notStockedLine:"Lac non ensemenc\u00e9. Les poissons pr\u00e9sents sont sauvages ou issus d'ensemencements trop anciens pour figurer au registre.",
  regsThisLake:"Limites et saisons",
  regsGuideTag:"Guide de p\u00eache de la Saskatchewan",
  regsNoNumbers:"Cette application n’affiche ni limite de prises, ni saison, ni restriction de taille pour ce plan d’eau. La Saskatchewan fixe des limites générales par zone de gestion et des règlements spéciaux pour certains plans d’eau, et ils changent. Plutôt que d’afficher un chiffre qui pourrait être faux, l’application vous renvoie aux pages de la province.",
  regsOpenGuide:"Page de pêche et guide de la Saskatchewan",
  regsStamp:"Guide de pêche de la Saskatchewan • un nouveau guide paraît chaque année",
  regsSpecial:"Les données de la Saskatchewan signalent un règlement spécial pour ce plan d’eau. Lisez son entrée dans le guide de pêche avant de pêcher — les limites générales ne sont peut-être pas celles qui s’appliquent ici.",regsSpecialBtn:"Règlements spéciaux par plan d’eau",regsLimitsBtn:"Dates de saison et limites générales",
  advMbNote:"Cette application n’affiche aucun conseil de consommation pour ce plan d’eau. Consultez les recommandations en vigueur sur la consommation de poisson sauvage en Saskatchewan avant de manger vos prises.",
  fishOnlineSub:"Renseignements gouvernementaux sur les lacs",fishOnlineSub2:"Renseignements et cartes du gouvernement",
  lakesNearYou:"Lacs pr\u00e8s de vous",sortedByDrive:"Tri\u00e9s selon la distance \u00e0 parcourir.",within:"Dans un rayon de",
  myLakesSub:"Vos lacs et parcs enregistr\u00e9s. Touchez \u2606 sur un lac ou un parc pour l'ajouter ici.",filterSavedPh:"Filtrer vos lacs enregistr\u00e9s",
  planTitle:"Planifier une sortie",planChange:"Modifier la sortie",planSub:"Choisissez vos dates et la distance.",planFrom:"Point de départ",planFromPh:"Entrez une ville",planFromMe:"Ma position, ou une ville",planGotMe:"Votre position est utilisée.",planNoLoc:"Position introuvable. Entrez plutôt une ville.",planStart:"Premier jour",planEnd:"Dernier jour",planFar:"Distance",planFish:"Poisson",planLaunchTick:"Rampe de mise à l’eau à proximité",planCampTick:"Camping à proximité",planGo:"Trouver des lacs",planWait:"Chargement des lacs en cours. Réessayez dans un instant.",planPast:"Ces dates sont passées. Choisissez-en d’autres.",planOrder:"Le dernier jour est avant le premier.",planLong:"Une sortie peut durer jusqu’à {n} jours.",planNoTown:"Aucune ville nommée « {q} ». Vérifiez l’orthographe.",planRange:"{a} au {b}",planRangeMonth:"{a} au {b} {m}",planNear:", près de {town}",planNearMe:", près de vous",planBest:"Meilleurs jours de pêche de votre sortie",planMoon:"Les étoiles suivent la lune. C’est une tradition, pas une promesse de poisson.",planLakes:"Lacs pour cette sortie",planLakeOne:"lac",planLakeMany:"lacs",planOfTown:"{d} de {town}",planOfMe:"{d} de vous",planStocked:"{n} ensemencés en {y}",planLaunch:"Rampe de mise à l’eau",planLaunchKm:"Rampe de mise à l’eau à {d}",planNoLaunch:"Aucune rampe répertoriée à moins de {n} km",planNoCamp:"Aucun camping répertorié à moins de {n} km",planSee:"Voir le lac",planAddLake:"Ajouter",planIn:"Dans ma sortie",planFull:"Une sortie peut compter jusqu’à {n} lacs.",planNone:"Aucun lac ensemencé ne correspond. Essayez une plus grande distance, un autre poisson, ou décochez une case.",planMore:"Afficher {n} autres lacs",planLines:"Les distances sont à vol d’oiseau. La route est plus longue. « À proximité » : une rampe à moins de {a} km ou un camping à moins de {b} km. Cette rampe peut être sur un autre plan d’eau : vérifiez avant de partir.",planAway:"Aussi dans votre sortie (touchez pour retirer)",planSaveOne:"Enregistrer la sortie (1 lac)",planSaveN:"Enregistrer la sortie ({n} lacs)",planSaved:"Sortie enregistrée.",planNext:"Ma prochaine sortie",planNextMany:"Mes prochaines sorties",planInDays:"Dans {n} jours",planTomorrow:"Demain",planNow:"En cours",planOpenPlan:"Ouvrir ce plan",planWx:"Météo",planWxLater:"S’affiche environ {n} jours avant le départ",planWxLoading:"Chargement des prévisions…",planWxNotYet:"Les prévisions ne couvrent pas encore vos dates",planWxNone:"Pas de prévisions pour l’instant. Il faut du réseau.",planWxSaved:"Enregistré : {when}.",planWxRest:"Les jours suivants s’afficheront à l’approche de la date.",planWxSource:"Source des données : Environnement et Changement climatique Canada.",planFromLake:"À {d} du lac",planBooking:"Réserver",planRules:"Règlements : Guide de pêche de la Saskatchewan",planSeason:"Vérifiez que la saison est ouverte à vos dates",planOpen:"Ouvrir",planStartTrip:"Démarrer une sortie",planOpenTrip:"Ouvrir ma sortie de pêche",planBring:"Quoi apporter",planBringSub:"Votre liste",planOf:"{a} sur {b}",planSoon:"Le {d}, un bouton vert « Démarrer une sortie » s’affichera ici.",planSend:"Envoyer à un ami",planOffline:"Enregistré sur votre téléphone : vous pouvez l’ouvrir au lac sans réseau.",planDelete:"Supprimer le plan",planDelAsk:"Supprimer ce plan?",planDeleted:"Plan supprimé.",planAnother:"Planifier une autre sortie",planPastTitle:"Plans passés",planAgain:"Réutiliser",planTextTitle:"Sortie de pêche :",
  photoAdd:"Ajouter une photo",photoAddForm:"📷 Ajouter une photo",photoChange:"Changer la photo",photoRemove:"Retirer la photo",photoRemoveSure:"Touchez encore pour retirer la photo",photoRemoved:"Photo retirée.",photoShare:"Partager l’image",photoFriend:"Ce que voit un ami",photoLake:"Afficher le nom du lac",photoLakeNote:"Désactivé à moins que vous l’activiez : votre coin reste le vôtre. Les photos restent sur votre téléphone.",photoDone:"Fermer",photoSaved:"Photo enregistrée.",photoSaveFail:"La photo n’a pas pu être enregistrée. Votre prise est intacte.",photoBad:"L’application n’a pas pu lire cette image. Essayez-en une autre.",photoGone:"Cette photo n’est pas sur cet appareil.",photoAlt:"Photo de votre prise : {fish}",photoChosen:"La photo choisie",photoDownloaded:"Image enregistrée dans vos téléchargements.",photoShareFail:"Impossible de partager l’image.",
  tripsCatches:"Sorties et prises",logbookSub:"Votre carnet, conserv\u00e9 sur cet appareil.",
  findFishHead:"\uD83D\uDD0E Trouver du poisson",findFishSub:"Trouvez les lacs o\u00f9 vit une esp\u00e8ce, pr\u00e8s de vous.",
  modeAny:"Partout o\u00f9 vit le poisson",modeStocked:"Lacs ensemenc\u00e9s seulement",
  anySpecies:"Toutes les esp\u00e8ces",anyYear:"Toutes les ann\u00e9es",optionalLakePh:"Nom du lac (facultatif)",
  onlyAccess:"Seulement les lacs avec un acc\u00e8s de p\u00eache \u00e0 proximit\u00e9",reset:"R\u00e9initialiser",
  allSpecies:"Toutes les esp\u00e8ces",allYears:"Toutes les ann\u00e9es",anyDistance:"Toute distance",clear:"Effacer",
  includeUnstocked:"Inclure les lacs non ensemenc\u00e9s",filtersChanged:"Filtres modifi\u00e9s \u2014 touchez Rechercher pour appliquer.",
  showAccess:"Afficher les acc\u00e8s de p\u00eache",showFMZ:"Afficher les zones de gestion des p\u00eaches",
  showDepth:"Afficher les courbes de profondeur",accessStatus:"Mises \u00e0 l'eau \u2022 acc\u00e8s riverain \u2022 quais",
  depthStatus:"Bathym\u00e9trie gouvernementale \u2022 pas pour la navigation",
  lakeMap:"Carte du lac",baseMap:"Carte",baseTopo:"Topo",
  expandMap:"Agrandir la carte",closeMap:"Quitter le plein \u00e9cran",
  tilesOffline:"Tuiles de carte indisponibles hors ligne \u2014 tout le reste fonctionne.",tapMarker:"Touchez un rep\u00e8re pour les d\u00e9tails",loading:"Chargement\u2026",
  baseHint:"Touchez Carte ou Topo pour changer l'affichage.",
  tilesSlow:"Topo charge des images cartographiques en direct et peut prendre un moment, surtout la premi\u00e8re fois.",
  findMe:"Me trouver",
  goToMap:"Voir la carte",
  trailOn:"Trac\u00e9\u202f: activ\u00e9",
  trailOff:"Trac\u00e9\u202f: d\u00e9sactiv\u00e9",
  clearTrail:"Effacer",
  spotsTitle:"Lieux de p\u00eache",
  spotsBtn:"Mes lieux",
  spotsNav:"Mes lieux",
  spotsNavTitle:"Mes lieux de p\u00eache",
  spotSearchPh:"Rechercher un lieu ou un lac",
  spotOne:"lieu",
  spotMany:"lieux",
  spotUnfiled:"Non class\u00e9",
  saveChanges:"Enregistrer",
  deleteSpot:"Supprimer",
  noSpotsAnywhere:"Aucun lieu pour l\u0027instant. Ouvrez un lac, puis maintenez votre doigt sur la carte.",
  noSpotsMatch:"Aucun lieu correspondant.",
  allSpots:"Tous",
  noSpotsInCategory:"Aucun lieu de cette couleur pour l\u0027instant.",
  openLakeFirst:"Ouvrez d\u0027abord un lac \u2014 les lieux de p\u00eache sont enregistr\u00e9s par lac.",
  hide:"Masquer",
  show:"Afficher",
  newSpot:"Nouveau lieu",
  spotNamePh:"Nom du lieu",
  saveSpot:"Enregistrer le lieu",
  spotsFull:"Liste pleine (50)",
  noSpots:"Aucun lieu pour l'instant. Appuyez sur + Nouveau lieu pour marquer le centre de la carte, ou maintenez votre doigt sur la carte.",
  tapMapForSpot:"Touchez la carte pour marquer un lieu.",
  trailsTitle:"Trac\u00e9s",
  currentTrail:"Trac\u00e9 en cours",
  saveTrail:"Enregistrer le trac\u00e9",
  trailNamePh:"Nom du trac\u00e9",
  tapAgain:"Touchez de nouveau",
  showTrail:"Afficher",
  hideTrail:"Masquer",
  noTrails:"Aucun trac\u00e9 pour l'instant. Activez Suivi et Trac\u00e9, et votre chemin sera enregistr\u00e9 ici.",
  trailsFull:"La liste des trac\u00e9s est pleine (30). Supprimez-en un pour en enregistrer un autre.",
  dayLen:"Dur\u00e9e du jour",dayLonger:"{n}\u00a0min de plus qu'hier",dayShorter:"{n}\u00a0min de moins qu'hier",daySame:"Comme hier",
  moonrise:"Lever de lune",moonset:"Coucher de lune",moonTomorrow:"demain",moonLitPct:"{n}\u00a0% \u00e9clair\u00e9e",
  trackingOn:"Suivi\u202f: activ\u00e9",
  trackingOff:"Suivi\u202f: d\u00e9sactiv\u00e9",
  officialSources:"Sources officielles de la Saskatchewan",
  regsSummaryNote:"Cette application ne reproduit pas les limites de prise ni les saisons de la Saskatchewan. Voici les sources officielles \u2014 consultez-les avant de p\u00eacher.",
  regsSummaryTitle:"Guide de pêche de la Saskatchewan",regsSummarySub:"Saisons, limites et règlements spéciaux",
  licences:"Permis de p\u00eache",licencesSub:"Acheter ou renouveler un permis de p\u00eache de la Saskatchewan",
  eatingGuide:"Consommation du poisson p\u00each\u00e9 en Saskatchewan",eatingGuideSub:"Information provinciale sur la pêche",
  ecWeather:"M\u00e9t\u00e9o d'Environnement Canada",ecWeatherSub:"Pr\u00e9visions et avertissements maritimes",
  openData:"GeoHub de la Saskatchewan",openDataSub:"Les jeux de donn\u00e9es derri\u00e8re cette application",
  footerSources:"Données d’ensemencement, de plans d’eau et d’espèces : ministère de l’Environnement de la Saskatchewan. Toponymes : Ressources naturelles Canada. Météo et alertes : Environnement et Changement climatique Canada.",
  footerDisclaimer:"Application non officielle du gouvernement de la Saskatchewan. V\u00e9rifiez toujours les r\u00e8glements en vigueur avant de p\u00eacher.",
  noSpeciesRecorded:"Aucune esp\u00e8ce r\u00e9pertori\u00e9e",notStocked:"Non ensemenc\u00e9",emptyHidden:"Non affichés : {n} sans ensemencement, espèce ni règlement spécial au dossier.",emptyShow:"Afficher",emptyShown:"Inclus : {n} sans ensemencement, espèce ni règlement spécial au dossier.",emptyHide:"Masquer",speciesUnavailable:"Esp\u00e8ce non disponible",
  exploreStocked:"Explorer les lacs de la Saskatchewan",stockedNearMe:"Lacs ensemenc\u00e9s pr\u00e8s de moi",recentWithin100:"Ensemenc\u00e9s r\u00e9cemment dans un rayon de 100\u00a0km",
  myFishingTrips:"Mes sorties de p\u00eache",tripsCount:"sorties",
  settings:"Param\u00e8tres",helpAbout:"Aide et \u00e0 propos",withinKm:"Dans un rayon de {n}\u00a0km",
  regsEnglishNote:"Les pages de la Saskatchewan auxquelles mènent ces liens sont en anglais.",
  stockingData:"Donn\u00e9es d'ensemencement",
  stockingDataNote:"Incluses dans l'application, qui s'ouvre donc sans réseau. Les nouvelles données arrivent avec les mises à jour de l'application.",
  checkStockings:"Vérifier les nouveaux ensemencements",checkingStockings:"Vérification…",
  asOf:"Données d'ensemencement de la Saskatchewan au",liveData:"Données d'ensemencement de la Saskatchewan, chargées en direct."
 }
};
let appLang=localStorage.getItem("sksl-language")||"en";
function t(k){return (I18N[appLang]&&I18N[appLang][k])||I18N.en[k]||k}
function setLanguage(lang){
 appLang=lang==="fr"?"fr":"en";localStorage.setItem("sksl-language",appLang);
 document.documentElement.lang=appLang;
 const en=$("langEN"),fr=$("langFR");if(en)en.classList.toggle("active",appLang==="en");if(fr)fr.classList.toggle("active",appLang==="fr");
 translateStaticUI();apply();
}
function translateStaticUI(){
 // Everything carrying a data-i18n key. Before this the switch reached eight
 // elements and roughly a hundred hardcoded English strings sat untouched, so
 // FR gave you French tabs on an English app.
 document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.dataset.i18n)});
 document.querySelectorAll("[data-i18n-ph]").forEach(el=>{el.placeholder=t(el.dataset.i18nPh)});
 document.querySelectorAll("[data-i18n-aria]").forEach(el=>{el.setAttribute("aria-label",t(el.dataset.i18nAria))});
 // The splash image now carries an instruction, not just branding, so a
 // screen reader has to hear it — alt="" would make it invisible.
 document.querySelectorAll("[data-i18n-alt]").forEach(el=>{el.setAttribute("alt",t(el.dataset.i18nAlt))});
 // The Regulations tab is static markup, so its banner is filled in here —
 // this runs on load and on every language switch.
 const rb=document.getElementById("regsStaleBanner");
 if(rb)rb.innerHTML=regsStaleNote();
 document.querySelectorAll("[data-i18n-within]").forEach(el=>{
  el.textContent=t("withinKm").replace("{n}",el.dataset.i18nWithin);
 });
 document.documentElement.lang=appLang;
 // Species wheels are rebuilt because their labels are translated while their
 // values stay English — the filters match on the value, so nothing shifts.
 if(typeof lakes!=="undefined"&&lakes.length)buildFilters(true);
 // The tab strip, the sort wheel, the run button and onboarding all carry
 // data-i18n keys now, so the walk above has already done them. v1x set each
 // of these by hand here, and the sort wheel was assigned by option index —
 // which did not match the markup order, so French swapped "Closest" and
 // "Best Match" on every switch.
 const tag=$("brandTagline");if(tag)tag.textContent=t("tagline");
 // The snapshot line is written when data loads, which is usually before the
 // user ever touches the language toggle. Re-render it here or FR leaves an
 // English sentence sitting under the dashboard.
 const age=$("dataAge");
 if(age&&age.textContent.trim())age.textContent=stockingBuilt?`${t("asOf")} ${stockingBuilt}.`:t("liveData");
 const hb=$("helpBtn");if(hb)hb.setAttribute("aria-label",t("help"));
 const ox=$("onboardText");if(ox)ox.textContent=t("onboardText");
}

/* SASKATCHEWAN STOCKED LAKES, built from Manitoba Stocked Lakes mtb-v1r.
   Comments marked MANITOBA or ONTARIO below are carried over unchanged: they
   record why the shared engine is the way it is. Anything specific to this
   province is marked SASKATCHEWAN. Saved-data names start "sksl-" (Ontario and
   Manitoba share an older prefix) so the three test sites can share one web address
   without reading each other's trips. */
const APP_VERSION="sk-v1l";
/* SASKATCHEWAN. The province's angling page is the stable address: the
   Anglers Guide PDF linked from it changes address every year, and a link
   that silently opens last year's guide is worse than one more tap. */
const SK_FISHING_HOME="https://www.saskatchewan.ca/residents/parks-culture-heritage-and-sport/hunting-trapping-and-angling/angling";
const SK_ANGLERS_GUIDE=SK_FISHING_HOME;
const SK_LIMITS="https://www.saskatchewan.ca/residents/parks-culture-heritage-and-sport/hunting-trapping-and-angling/angling/season-dates-and-limits";
const SK_SPECIAL_REGS="https://www.saskatchewan.ca/residents/parks-culture-heritage-and-sport/hunting-trapping-and-angling/angling/management-zones-and-special-regulations";
const SK_LICENCE="https://www.saskatchewan.ca/residents/parks-culture-heritage-and-sport/hunting-trapping-and-angling/angling/buy-an-angling-licence";
/* PROTOTYPE: relative, so the test site opens its own copy. The App Store
   build needs the hosted address here (a relative link opens inside the app
   with no way back). */
/* sk-v1e: on the website the policy is the page next door. Inside the iPhone
   app a relative link is a link to the app's own scheme, which a new-window
   tap cannot open -- the link did nothing. There it points at the public copy,
   which the app hands to Safari like every other outside link. */
const PRIVACY_URL=location.protocol.indexOf("http")===0?"privacy.html":"https://richardjallinson.github.io/Saskatchewan-Stocked-Lakes/privacy.html";
const BATHY_LAYER=30;
let rows=[],lakes=[],shown=[],fmzFeatures=[],fmzLoaded=false,speciesLoaded=false,userLoc=null,currentView="explore";
/* Reading saved data must never be able to stop this file. Returns the
   fallback when a value is missing or damaged, and parks the unreadable text
   under "<key>-damaged" (first time only) so nothing is thrown away by the
   next save. (From Ontario v7q.) */
function storedJSON(key,fallback){
 let raw=null;
 try{raw=storedRaw(key)}catch(e){return fallback}
 if(raw==null||raw==="")return fallback;
 try{
  const v=JSON.parse(raw);
  if(v==null||typeof v!=="object"||Array.isArray(v)!==Array.isArray(fallback))throw new Error("shape");
  return v;
 }catch(e){
  try{if(localStorage.getItem(key+"-damaged")==null)localStorage.setItem(key+"-damaged",raw)}catch(_){}
  return fallback;
 }
}
function storedList(k){return storedJSON(k,[])}
/* A full store makes setItem throw. That used to stop the save half way: the
   Documents copy was skipped and nobody was told. What would not fit is held
   here instead, still goes to the Documents file, and on the web, where there
   is no such file, the person is told. */
var unsavedStore={};
function storedRaw(k){return k in unsavedStore?unsavedStore[k]:localStorage.getItem(k)}
function storeSave(k,text){
 try{localStorage.setItem(k,text);delete unsavedStore[k];return true}
 catch(e){unsavedStore[k]=text;if(!nativeBridge("persistStore"))toast(t("storageFull"));return false}
}
let plans=[];
let trips=storedList("sksl-trips"),recentLakes=storedList("sksl-recent");
let advisoryLocations=[],advisoriesLoaded=false,favoriteKeys=new Set(storedList("sksl-favorites"));
const $=id=>document.getElementById(id);

/* ---------------------------------------------------------------------------
   Leaflet guard.

   Everything below this point assumes Leaflet loaded. If it didn't, the very
   next line used to throw a ReferenceError, which killed the whole script -
   no search, no stats, no buttons, no data. Nothing on the page worked.

   Now: if L is missing we install an inert stand-in so the rest of the app
   (search, filters, lists, regulations, trips) keeps working, and we say so
   in the map card instead of failing silently.
--------------------------------------------------------------------------- */
let mapAvailable = typeof L !== "undefined";
if (!mapAvailable) {
  const inert = new Proxy(function () {}, {
    get: (_t, prop) => (prop === "then" ? undefined : () => inert),
    apply: () => inert
  });
  window.L = inert;
  document.addEventListener("DOMContentLoaded", () => {
    const n = document.getElementById("mapNotice");
    if (n) {
      n.textContent = "The map didn't load. Everything else still works - search for a lake by name below.";
      n.classList.remove("hidden");
    }
    const m = document.getElementById("map");
    if (m) m.style.display = "none";
  });
}

/* MANITOBA: was Ontario's [46.2,-81.0], which is Sudbury. Until a search or
   My Location moves it, the map opened on the wrong province. */
const map=L.map("map").setView([54.4,-105.9],5);

const markerLayer=L.layerGroup().addTo(map);

/* Location tracking: continuous positioning with a blue dot that follows the
   user and auto-pans the map to keep them centered. Toggle on/off by tapping.
   Uses watchPosition for continuous updates; stops watching when tracking is
   off or when the user leaves the app. */
/* Live location, shared by both maps. One GPS watch feeds a dot on the main
   map and a dot on the lake sheet's map; the button appears on both and the
   two stay in step, because "am I over that 40-foot hole yet" is a lake-sheet
   question and the sheet is where the contours are. */
let locationWatchId=null,userTracking=false,lastFix=null;
const userDots={main:null,detail:null};
const trackButtons=[];
/* ---- Breadcrumb trail ---------------------------------------------------
   The path travelled while tracking is on, drawn on both maps. Recorded off
   the same GPS watch as the dot -- no second watch, no extra battery -- and
   kept on the device like everything else here. Useful for a trolling pass:
   where exactly did that drift go, and can I run it again.
   Points are thinned by distance rather than by time, so sitting still on
   anchor doesn't pile up thousands of identical fixes, and capped so a long
   season cannot grow the store without bound. */
const TRAIL_MIN_M=12,TRAIL_MAX_POINTS=3000;
/* Whether tracking lays crumbs at all. Separate from tracking itself --
   "follow me" and "record where I went" are different wants, and the person
   asked for exactly this split. Remembered across launches; default on. */
let trailRecording=false;
let trail=[];
try{trail=JSON.parse(localStorage.getItem("sksl-trail")||"[]")||[]}catch(e){trail=[]}
const trailLines={main:null,detail:null};
let trailSaveTimer=null;
function saveTrailSoon(){
 /* Batched: writing localStorage on every GPS fix is a needless stall on the
    main thread while someone is driving. */
 if(trailSaveTimer)return;
 trailSaveTimer=setTimeout(()=>{
  trailSaveTimer=null;
  try{localStorage.setItem("sksl-trail",JSON.stringify(trail))}catch(e){}
 },4000);
}
function metresBetween(a,b){
 const R=6371000,dLat=(b[0]-a[0])*Math.PI/180,dLon=(b[1]-a[1])*Math.PI/180,
       la=a[0]*Math.PI/180,lb=b[0]*Math.PI/180;
 const h=Math.sin(dLat/2)**2+Math.cos(la)*Math.cos(lb)*Math.sin(dLon/2)**2;
 return 2*R*Math.asin(Math.sqrt(h));
}
function trailLengthM(){
 let m=0;for(let i=1;i<trail.length;i++)m+=metresBetween(trail[i-1],trail[i]);
 return m;
}
function drawTrail(which,mapObj){
 if(!mapObj)return;
 if(trailLines[which]){try{mapObj.removeLayer(trailLines[which])}catch(e){}trailLines[which]=null}
 if(trail.length<2)return;
 trailLines[which]=L.polyline(trail,{color:"#D5007F",weight:4,opacity:.9,
  lineJoin:"round",lineCap:"round",interactive:false}).addTo(mapObj);
 trailLines[which].bringToFront&&trailLines[which].bringToFront();
}
function redrawTrails(){drawTrail("main",map);drawTrail("detail",detailMap);paintTrailButtons()}
function addTrailPoint(lat,lon){
 if(!trailRecording)return;
 const p=[Number(lat.toFixed(6)),Number(lon.toFixed(6))];
 const last=trail[trail.length-1];
 if(last&&metresBetween(last,p)<TRAIL_MIN_M)return;
 trail.push(p);
 if(trail.length>TRAIL_MAX_POINTS)trail=trail.slice(-TRAIL_MAX_POINTS);
 saveTrailSoon();redrawTrails();
}
function clearTrail(){
 trail=[];
 try{localStorage.removeItem("sksl-trail")}catch(e){}
 redrawTrails();
}
const trailButtons=[];
function paintTrailButtons(){
 const has=trail.length>1;
 trailButtons.forEach(b=>{
  const lb=b.querySelector(".locLabel");
  if(lb)lb.textContent=t("trailsBtn");
 });
}
const trailToggleButtons=[];
function paintTrailToggles(){
 trailToggleButtons.forEach(b=>{
  b.classList.toggle("recording",trailRecording);
  b.setAttribute("aria-label",trailRecording?t("trailOn"):t("trailOff"));
  const lb=b.querySelector(".locLabel");
  if(lb)lb.textContent=t("recordBtn");
 });
}
function setTrailRecording(on){
 trailRecording=on;
 paintTrailToggles();
}
const TrailToggleControl=L.Control.extend({
 options:{position:"bottomleft"},
 onAdd:function(m){
  const cn=L.DomUtil.create("div","leaflet-bar leaflet-control mapBarBtn");
  const btn=L.DomUtil.create("a","",cn);
  btn.href="#";
  btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19c3-1 4-4 2-6S3 9 5 7s6-1 8 1 2 5 4 6 4 0 4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 4"/></svg><span class="locLabel"></span>';
  trailToggleButtons.push(btn);
  L.DomEvent.on(btn,"click",L.DomEvent.preventDefault);
  L.DomEvent.on(btn,"click",()=>setTrailRecording(!trailRecording));
  paintTrailToggles();
  return cn;
 }
});
/* ---- Saved trails -------------------------------------------------------
   The workflow the chartplotters taught boaters: record a track, save it
   with a name, and show it again another day so the live dot can ride
   yesterday's safe line back through the fog. All on-device.
   No native browser dialog boxes anywhere in this panel: the WKWebView
   wrapper does not implement the JS panel delegates, so those calls fail
   silently in the App Store build -- the old Clear dialog was in fact
   broken there. Destructive taps use tap-again-to-confirm instead. */
const SAVED_TRAILS_MAX=30;
let savedTrails=[];
try{savedTrails=JSON.parse(localStorage.getItem("sksl-saved-trails")||"[]")||[]}catch(e){savedTrails=[]}
let shownTrailIds=[];
try{shownTrailIds=JSON.parse(localStorage.getItem("sksl-trails-shown")||"[]")||[]}catch(e){shownTrailIds=[]}
const savedTrailLines={main:{},detail:{}};
function persistSavedTrails(){storeSave("sksl-saved-trails",JSON.stringify(savedTrails));durableSoon()}
function persistShown(){storeSave("sksl-trails-shown",JSON.stringify(shownTrailIds));durableSoon()}
function drawSavedTrails(which,mapObj){
 if(!mapObj)return;
 Object.keys(savedTrailLines[which]).forEach(id=>{
  try{mapObj.removeLayer(savedTrailLines[which][id])}catch(e){}
 });
 savedTrailLines[which]={};
 savedTrails.forEach(tr=>{
  if(shownTrailIds.indexOf(tr.id)===-1||!tr.pts||tr.pts.length<2)return;
  savedTrailLines[which][tr.id]=L.polyline(tr.pts,{color:"#7B3FA0",weight:4,opacity:.85,
   lineJoin:"round",lineCap:"round",interactive:false}).addTo(mapObj);
 });
}
function redrawSavedTrails(){drawSavedTrails("main",map);drawSavedTrails("detail",detailMap)}
function defaultTrailName(){
 const d=new Date();
 return d.toLocaleDateString(appLang==="fr"?"fr-CA":"en-CA",{month:"short",day:"numeric"})+" \u00b7 "+
        d.toLocaleTimeString(appLang==="fr"?"fr-CA":"en-CA",{hour:"numeric",minute:"2-digit"});
}
function saveCurrentTrail(name){
 if(trail.length<2)return false;
 if(savedTrails.length>=SAVED_TRAILS_MAX)return false;
 const tr={id:"t"+Date.now(),name:(name||defaultTrailName()).slice(0,60),
           pts:trail.slice(),km:trailLengthM()/1000,ts:Date.now()};
 savedTrails.unshift(tr);persistSavedTrails();
 /* A trail saved is a trail you meant to see: shown immediately, and the
    live recording is archived into it rather than left duplicated in gold. */
 shownTrailIds.push(tr.id);persistShown();
 clearTrail();redrawSavedTrails();renderTrailPanel();
 return true;
}
function toggleTrailShown(id){
 const i=shownTrailIds.indexOf(id);
 if(i===-1)shownTrailIds.push(id);else shownTrailIds.splice(i,1);
 persistShown();redrawSavedTrails();renderTrailPanel();
}
function deleteSavedTrail(id){
 savedTrails=savedTrails.filter(x=>x.id!==id);persistSavedTrails();
 shownTrailIds=shownTrailIds.filter(x=>x!==id);persistShown();
 redrawSavedTrails();renderTrailPanel();
}
let trailPanelEl=null;
function trailPanel(){
 if(trailPanelEl)return trailPanelEl;
 trailPanelEl=document.createElement("div");
 trailPanelEl.id="trailPanel";
 trailPanelEl.className="trailPanel hidden";
 document.body.appendChild(trailPanelEl);
 trailPanelEl.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  const act=b.dataset.act,id=b.dataset.id;
  if(act==="close")toggleTrailPanel(false);
  else if(act==="save"){
   const inp=trailPanelEl.querySelector("#trailNameInput");
   saveCurrentTrail(inp&&inp.value.trim());
  }else if(act==="clear"||act==="del"){
   /* Two taps for anything destructive: the first arms the button. */
   if(b.dataset.armed){
    if(act==="clear"){clearTrail();renderTrailPanel()}
    else deleteSavedTrail(id);
   }else{b.dataset.armed="1";b.classList.add("armed");b.textContent=t("tapAgain")}
  }else if(act==="toggle")toggleTrailShown(id);
 });
 return trailPanelEl;
}
function escHtml(x){return String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function renderTrailPanel(){
 const p=trailPanel();
 let h='<div class="tpHead"><b>'+t("trailsTitle")+'</b><button type="button" data-act="close" aria-label="Close">\u00d7</button></div>';
 if(trail.length>1){
  h+='<div class="tpCurrent"><div class="tpRowTop">'+t("currentTrail")+' \u2014 '+(trailLengthM()/1000).toFixed(1)+' km</div>'+
     '<div class="tpReady">'+t("trailReadyToSave")+'</div>'+
     '<input id="trailNameInput" maxlength="60" placeholder="'+t("trailNamePh")+'" value="'+escHtml(defaultTrailName())+'">'+
     '<div class="tpBtns"><button type="button" class="tpSave" data-act="save">'+t("saveTrail")+'</button>'+
     '<button type="button" class="tpDanger" data-act="clear">'+t("clearTrail")+'</button></div>'+
     (savedTrails.length>=SAVED_TRAILS_MAX?'<div class="tpNote">'+t("trailsFull")+'</div>':'')+
     '</div>';
 }
 if(savedTrails.length){
  h+='<div class="tpList">'+savedTrails.map(tr=>{
   const on=shownTrailIds.indexOf(tr.id)!==-1;
   return '<div class="tpRow"><div class="tpMeta"><span class="tpName">'+escHtml(tr.name)+'</span>'+
    '<span class="tpSub">'+tr.km.toFixed(1)+' km</span></div>'+
    '<button type="button" data-act="toggle" data-id="'+tr.id+'" class="'+(on?"on":"")+'">'+(on?t("hideTrail"):t("showTrail"))+'</button>'+
    '<button type="button" class="tpDanger" data-act="del" data-id="'+tr.id+'" aria-label="Delete"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M10 4h4M7 7l1 13h8l1-13M10 11v6M14 11v6"/></svg></button></div>';
  }).join("")+'</div>';
 }
 if(trail.length<2){
  h+='<div class="tpHint">'+(trailRecording?t("trailRecordingHint"):t("trailStartHint"))+'</div>';
 }
 if(trail.length<2&&!savedTrails.length)h+='<div class="tpNote">'+t("noTrails")+'</div>';
 p.innerHTML=h;
}
function toggleTrailPanel(on){
 const p=trailPanel();
 const show=on===undefined?p.classList.contains("hidden"):on;
 if(show)renderTrailPanel();
 p.classList.toggle("hidden",!show);
}
const TrailControl=L.Control.extend({
 options:{position:"bottomleft"},
 onAdd:function(m){
  const cn=L.DomUtil.create("div","leaflet-bar leaflet-control mapBarBtn");
  const btn=L.DomUtil.create("a","",cn);
  btn.href="#";btn.setAttribute("aria-label",t("trailsTitle"));
  btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span class="locLabel"></span>';
  trailButtons.push(btn);
  L.DomEvent.on(btn,"click",L.DomEvent.preventDefault);
  L.DomEvent.on(btn,"click",()=>toggleTrailPanel());
  paintTrailButtons();
  return cn;
 }
});
// Waypoint system: fishing spots, marked and named
const SPOT_COLORS=[{key:"gold",hex:"#D4A017",label:"Gold"},{key:"blue",hex:"#4A90E2",label:"Blue"},{key:"purple",hex:"#9B59B6",label:"Purple"},{key:"red",hex:"#E74C3C",label:"Red"},{key:"green",hex:"#27AE60",label:"Green"},{key:"orange",hex:"#E67E22",label:"Orange"}];
let savedSpots={},shownSpotIds={},spotCreationMode=false,currentLakeForSpots=null;
const spotLines={main:{},detail:{}};
try{savedSpots=JSON.parse(localStorage.getItem("sksl-spots")||"{}")}catch(e){}
try{shownSpotIds=JSON.parse(localStorage.getItem("sksl-spots-shown")||"{}")}catch(e){}
function lakeKeyForSpots(l){
 if(!l)return "";
 /* `key` is the grouping id every lake object is built with and is always
    present; waterbodyId is blank for many lakes and `id` does not exist at
    all, so the old fallback put every keyless lake in one shared bucket --
    which is how a spot saved on one lake appeared on another. */
 return String(l.key||l.waterbodyId||`${l.lat},${l.lon}`);
}
/* One-time move of spots saved under the old shared bucket. They cannot be
   attributed to a lake after the fact, so they are parked under a key no
   lake resolves to rather than deleted: nothing of the person's is thrown
   away, and no lake shows someone else's marks. */
(function migrateStrandedSpots(){
 try{
  if(savedSpots&&savedSpots.unnamed&&!savedSpots["__unfiled"]){
   savedSpots["__unfiled"]=savedSpots.unnamed;delete savedSpots.unnamed;
   if(shownSpotIds&&shownSpotIds.unnamed){shownSpotIds["__unfiled"]=shownSpotIds.unnamed;delete shownSpotIds.unnamed}
   localStorage.setItem("sksl-spots",JSON.stringify(savedSpots));
   localStorage.setItem("sksl-spots-shown",JSON.stringify(shownSpotIds));
  }
 }catch(e){}
})();
function getSpots(lk){return savedSpots[lk]||[]}
function setSpots(lk,spots){savedSpots[lk]=spots;storeSave("sksl-spots",JSON.stringify(savedSpots));durableSoon()}
function getShownSpots(lk){return shownSpotIds[lk]||[]}
function setShownSpots(lk,ids){shownSpotIds[lk]=ids;storeSave("sksl-spots-shown",JSON.stringify(shownSpotIds));durableSoon()}
/* Icon library for spots: what Navionics calls symbols. Each is a compact
   SVG path drawn in the chosen colour, so a "blue fish" and a "red fish"
   are the same shape in different category colours. */
const SPOT_ICONS=[
 /* Solid silhouettes with a dark outline on purpose: these render at 26px
    over busy basemaps, where thin line-art vanishes. Chart-style symbols. */
 {key:"pin",label:"Pin",svg:'<path d="M12 2a7 7 0 0 1 7 7c0 4.8-5.3 10.6-6.6 12a.55.55 0 0 1-.8 0C10.3 19.6 5 13.8 5 9a7 7 0 0 1 7-7z"/><circle cx="12" cy="9" r="2.5" fill="#13263C" stroke="none"/>'},
 {key:"fish",label:"Fish",svg:'<path d="M2.5 12c2.6-3.6 6.1-5.4 9.3-5.4 2.9 0 5.4 1.7 7.2 5.4-1.8 3.7-4.3 5.4-7.2 5.4-3.2 0-6.7-1.8-9.3-5.4z"/><path d="M16.8 12l5.2-4.2-1.7 4.2 1.7 4.2z"/><circle cx="7.6" cy="10.9" r="1.1" fill="#13263C" stroke="none"/>'},
 {key:"boat",label:"Boat",svg:'<path d="M2.5 13.5c1.8-.7 3-2.6 3.6-5.2l.6.1c.3 1.9.2 3.5-.3 4.9h11.8V9.6h1.9v3.7h1.4l-1.6 3.4H4.2z"/><path d="M18.2 7.4h1.9v2.2h-1.9z"/><path d="M3.5 19h17" fill="none" stroke-width="2"/>'},
 {key:"anchor",label:"Anchor",svg:'<circle cx="12" cy="5" r="2.1"/><path d="M11 7.6h2V18.2a6.4 6.4 0 0 0 5.2-3.6l1.9 1a9 9 0 0 1-16.2 0l1.9-1A6.4 6.4 0 0 0 11 18.2z"/><path d="M8.6 9.4h6.8" fill="none" stroke-width="2"/>'},
 {key:"star",label:"Star",svg:'<path d="M12 2.5l2.8 6 6.5.8-4.8 4.4 1.3 6.4L12 16.9l-5.8 3.2 1.3-6.4L2.7 9.3l6.5-.8z"/>'},
 {key:"hazard",label:"Hazard",svg:'<path d="M12 3.2 22 20.2H2z"/><rect x="11" y="9.2" width="2" height="5.6" rx="1" fill="#13263C" stroke="none"/><circle cx="12" cy="17.4" r="1.15" fill="#13263C" stroke="none"/>'},
 {key:"weeds",label:"Weeds",svg:'<path d="M6.2 20c-.6-4.6.3-7.8 2-10.6 1 2.8 1.3 6 .3 10.6z"/><path d="M11.2 20c-.6-5.6.3-9.6 1.1-12.6 1 3 1.5 7 .6 12.6z"/><path d="M16.4 20c-.5-3.8.5-6.6 2.1-8.6.7 2.4.6 4.9-.6 8.6z"/><path d="M3.5 20.4h17" fill="none" stroke-width="2"/>'},
 {key:"dock",label:"Dock",svg:'<rect x="3" y="8.5" width="18" height="3.4" rx="1"/><rect x="4.6" y="11.9" width="2.1" height="8"/><rect x="10.95" y="11.9" width="2.1" height="8"/><rect x="17.3" y="11.9" width="2.1" height="8"/>'},
 /* One buoy, two jobs: the colour picker makes it port (red) or starboard
    (green), same as the water. Body, top light, waterline. */
 {key:"buoy",label:"Buoy",svg:'<circle cx="12" cy="3.6" r="1.4"/><path d="M9.6 5.6h4.8l-.9 8.8h-3z"/><path d="M4 17h16" fill="none" stroke-width="2"/><path d="M6.5 20h11" fill="none" stroke-width="2"/>'},
 {key:"tent",label:"Camp",svg:'<path d="M8.6 1.8L12 5.6l3.4-3.8 1.2 1L13 7 22 19H2L11 7 7.4 2.8z"/><path d="M12 11l3.2 8H8.8z" fill="#13263C" stroke="none"/><path d="M1.5 19h21" fill="none" stroke-width="1.6"/>'},
 {key:"ramp",label:"Ramp",svg:'<path d="M3 19.5 21 9.8v9.7z"/><path d="M11.6 8.9l6.4-3.6 1.1 1.9-6.4 3.7z"/>'},
 {key:"park",label:"Park",svg:'<rect x="4" y="7.6" width="16" height="2.6" rx="1"/><path d="M8.2 10.2 5.4 19M15.8 10.2 18.6 19" fill="none" stroke-width="2"/><rect x="2.2" y="13.4" width="6.2" height="2.2" rx="1"/><rect x="15.6" y="13.4" width="6.2" height="2.2" rx="1"/>'}
];
function spotIconSvg(iconKey,hex,size){
 const ic=SPOT_ICONS.find(x=>x.key===iconKey)||SPOT_ICONS[0];
 return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" style="display:block"><g fill="'+hex+'" stroke="#13263C" stroke-width="1.2" stroke-linejoin="round">'+ic.svg+'</g></svg>';
}
function spotMarker(lat,lon,colorKey,iconKey,name){
 const c=SPOT_COLORS.find(x=>x.key===colorKey);const hex=c?c.hex:"#D4A017";
 const icon=L.divIcon({className:"spotDiv",html:spotIconSvg(iconKey||"pin",hex,26),iconSize:[26,26],iconAnchor:[13,13]});
 /* Tappable: a tap opens the spot's name in a bubble, same as the lake
    marker's -- "which fish was that one again" answered on the map itself. */
 const m=L.marker([lat,lon],{icon,keyboard:false});
 if(name)m.bindPopup(escHtml(name),{closeButton:true,offset:[0,-6]});
 return m;
}
function drawSpots(which,mapObj){if(!mapObj||!currentLakeForSpots)return;Object.keys(spotLines[which]||{}).forEach(id=>{try{mapObj.removeLayer(spotLines[which][id])}catch(e){}});spotLines[which]={};const lk=lakeKeyForSpots(currentLakeForSpots);const shown=getShownSpots(lk);getSpots(lk).forEach(sp=>{if(shown.indexOf(sp.id)!==-1)spotLines[which][sp.id]=spotMarker(sp.lat,sp.lon,sp.color,sp.icon,sp.name).addTo(mapObj)})}
function redrawSpots(){drawSpots("main",map);drawSpots("detail",detailMap)}
function setSpotCreation(on){spotCreationMode=on;document.body.classList.toggle("spotCreating",on)}
function spotLongPress(e){
 /* Press and hold anywhere on the map to drop a pin there -- tomorrow's
    spots, an access point across the bay. Leaflet turns an iOS long-press
    into its contextmenu event, so no hand-rolled touch timers. */
 if(!currentLakeForSpots)return;
 if(e.originalEvent&&e.originalEvent.preventDefault)try{e.originalEvent.preventDefault()}catch(_){}
 showSpotCreate(e.latlng.lat,e.latlng.lng);
}
function mapClickForSpot(e){if(!spotCreationMode||!currentLakeForSpots)return;setSpotCreation(false);showSpotCreate(e.latlng.lat,e.latlng.lng)}
let spotPanelEl=null,tempSpotMarker=null,tempSpotMap=null;
function defaultSpotName(){const d=new Date();return d.toLocaleDateString(appLang==="fr"?"fr-CA":"en-CA",{month:"short",day:"numeric"})+" \u00b7 "+d.toLocaleTimeString(appLang==="fr"?"fr-CA":"en-CA",{hour:"numeric",minute:"2-digit"})}
function clearTempSpot(){if(tempSpotMarker&&tempSpotMap){try{tempSpotMap.removeLayer(tempSpotMarker)}catch(e){}}tempSpotMarker=null;tempSpotMap=null}
function spotPanel(){if(spotPanelEl)return spotPanelEl;spotPanelEl=document.createElement("div");spotPanelEl.id="spotPanel";spotPanelEl.className="spotPanel hidden";document.body.appendChild(spotPanelEl);document.addEventListener("click",e=>{try{if(!spotPanelEl||spotPanelEl.classList.contains("hidden"))return;if(!spotPanelEl.contains(e.target))return;const b=e.target.closest("button");if(!b)return;const act=b.dataset.act,id=b.dataset.id,lk=b.dataset.lk;if(act==="color"){spotPanelEl.querySelectorAll(".spSwatch").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");}
  else if(act==="icon"){spotPanelEl.querySelectorAll(".spIcon").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");}
  else if(act==="filter"){spotFilter=b.dataset.color||null;renderSpotList(lakeKeyForSpots(currentLakeForSpots));}
  else if(act==="close"){clearTempSpot();toggleSpotPanel(false);}else if(act==="new"){
   /* The pin lands at the centre of whichever map is in front. With Track On
      the map is centred on the boat, so this marks where you are right now --
      the catch-a-fish-mark-the-spot flow, one tap, no modes. Pan the map
      first to mark somewhere else. */
   const m=(document.body.classList.contains("sheetOpen")&&detailMap)?detailMap:map;
   const c=m.getCenter();
   showSpotCreate(c.lat,c.lng);
  }else if(act==="save"){
   const inp=spotPanelEl.querySelector("#spotNameInput");
   const sel=spotPanelEl.querySelector(".spSwatch.sel");
   const ico=spotPanelEl.querySelector(".spIcon.sel");
   const nm=(inp&&inp.value.trim())||defaultSpotName();
   const c=(sel&&sel.dataset.color)||"gold";
   clearTempSpot();
   saveSpot(lk,Number(b.dataset.lat),Number(b.dataset.lon),nm,c,(ico&&ico.dataset.icon)||"pin");
  }else if(act==="toggle"){const shown=getShownSpots(lk),i=shown.indexOf(id);if(i===-1)shown.push(id);else shown.splice(i,1);setShownSpots(lk,shown);redrawSpots();renderSpotList(lk)}else if(act==="del"){if(b.dataset.armed){let spots=getSpots(lk);spots=spots.filter(x=>x.id!==id);setSpots(lk,spots);redrawSpots();renderSpotList(lk)}else{b.dataset.armed="1";b.classList.add("armed");b.textContent=t("tapAgain")}}}catch(err){try{spotPanelEl.innerHTML='<div class="spNote">Spots error: '+String(err.message)+"</div>";spotPanelEl.classList.remove("hidden")}catch(_){}}},true);return spotPanelEl}
function saveSpot(lk,lat,lon,nm,col,ic){let spots=getSpots(lk);if(spots.length>=50)return;const sp={id:"s"+Date.now(),lat:Number(lat.toFixed(6)),lon:Number(lon.toFixed(6)),name:nm.slice(0,50),color:col,icon:ic||"pin",ts:Date.now()};spots.unshift(sp);setSpots(lk,spots);const shown=getShownSpots(lk);if(shown.indexOf(sp.id)===-1)shown.push(sp.id);setShownSpots(lk,shown);redrawSpots();renderSpotList(lk)}
function showSpotCreate(lat,lon){const p=spotPanel();if(!p)return;
 clearTempSpot();
 tempSpotMap=(document.body.classList.contains("sheetOpen")&&detailMap)?detailMap:map;
 try{tempSpotMarker=L.circleMarker([lat,lon],{radius:10,color:"#13263C",weight:3,fillColor:"#fff",fillOpacity:.6,interactive:false}).addTo(tempSpotMap)}catch(e){}
 const lk=lakeKeyForSpots(currentLakeForSpots);
 let h='<div class="spHead"><b>'+t("newSpot")+'</b><button type="button" data-act="close" aria-label="Close">\u00d7</button></div>'+
   '<div class="spCreate"><input id="spotNameInput" maxlength="50" placeholder="'+t("spotNamePh")+'">'+
   '<div class="spIconRow">';
 SPOT_ICONS.forEach(ic=>{h+='<button type="button" class="spIcon'+(ic.key==="pin"?" sel":"")+'" data-act="icon" data-icon="'+ic.key+'" aria-label="'+ic.label+'">'+spotIconSvg(ic.key,"#5B6B7C",22)+'</button>'});
 h+='</div><div class="spColorRow">';
 SPOT_COLORS.forEach(c=>{h+='<button type="button" class="spSwatch'+(c.key==="gold"?" sel":"")+'" data-act="color" data-color="'+c.key+'" style="background:'+c.hex+'" aria-label="'+c.label+'"></button>'});
 h+='</div><div class="spBtns"><button type="button" class="spSave" data-act="save" data-lk="'+lk+'" data-lat="'+lat+'" data-lon="'+lon+'">'+t("saveSpot")+'</button><button type="button" data-act="close">'+t("cancel")+'</button></div></div>';
 if(savedSpots[lk]&&savedSpots[lk].length>=50)h+='<div class="spNote">'+t("spotsFull")+'</div>';
 p.innerHTML=h;p.classList.remove("hidden")}
let spotFilter=null;
function renderSpotList(lk){const p=spotPanel();if(!p)return;
 const all=getSpots(lk),shown=getShownSpots(lk);
 const spots=spotFilter?all.filter(x=>x.color===spotFilter):all;
 let h='<div class="spHead"><b>'+t("spotsTitle")+'</b><span class="spHeadBtns"><button type="button" class="spNew" data-act="new">+ '+t("newSpot")+'</button><button type="button" data-act="close" aria-label="Close">\u00d7</button></span></div>';
 /* Category chips, Avenza-style: All plus one per colour. Tap a colour to
    see only that category -- red for caught fish, blue for structure,
    whatever system the angler has settled on. */
 h+='<div class="spFilters"><button type="button" data-act="filter" data-color="" class="'+(spotFilter?"":"on")+'">'+t("allSpots")+'</button>';
 SPOT_COLORS.forEach(c=>{h+='<button type="button" data-act="filter" data-color="'+c.key+'" class="spFilterDot'+(spotFilter===c.key?" on":"")+'" style="background:'+c.hex+'" aria-label="'+c.label+'"></button>'});
 h+='</div>';
 if(spots.length){
  h+='<div class="spList">'+spots.map(sp=>{
   const on=shown.indexOf(sp.id)!==-1;
   const hex=(SPOT_COLORS.find(x=>x.key===sp.color)||{}).hex||"#D4A017";
   return '<div class="spRow"><span class="spRowIcon">'+spotIconSvg(sp.icon||"pin",hex,22)+'</span><div class="spMeta"><span class="spName">'+escHtml(sp.name)+'</span></div><button type="button" data-act="toggle" data-id="'+sp.id+'" data-lk="'+lk+'" class="'+(on?"on":"")+'">'+(on?t("hide"):t("show"))+'</button><button type="button" class="spDanger" data-act="del" data-id="'+sp.id+'" data-lk="'+lk+'" aria-label="Delete"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M10 4h4M7 7l1 13h8l1-13M10 11v6M14 11v6"/></svg></button></div>';
  }).join("")+'</div>';
 }else if(all.length){
  h+='<div class="spNote">'+t("noSpotsInCategory")+'</div>';
 }else{
  h+='<div class="spNote">'+t("noSpots")+'</div>';
 }
 p.innerHTML=h}
function toggleSpotPanel(on){
 try{
  const p=spotPanel();if(!p)return;
  const show=on===undefined?p.classList.contains("hidden"):on;
  if(show){
   if(!currentLakeForSpots){
    /* Spots belong to a lake; on the main map before any lake has been
       opened there is nothing to list. Say so instead of throwing. */
    p.innerHTML='<div class="spHead"><b>'+t("spotsTitle")+'</b><button type="button" data-act="close" aria-label="Close">\u00d7</button></div><div class="spNote">'+t("openLakeFirst")+'</div>';
   }else{
    renderSpotList(lakeKeyForSpots(currentLakeForSpots));
   }
  }
  p.classList.toggle("hidden",!show);
 }catch(err){
  /* Surface it where a phone user can actually see it -- in the panel,
     which outranks even the fullscreen sheet. */
  try{
   const p=spotPanelEl;
   if(p){p.innerHTML='<div class="spNote">Spots error: '+String(err.message)+'</div>';p.classList.remove("hidden")}
  }catch(_){}
 }
}
const SpotsControl=L.Control.extend({options:{position:"bottomleft"},onAdd:function(m){const cn=L.DomUtil.create("div","leaflet-bar leaflet-control mapBarBtn");const btn=L.DomUtil.create("a","",cn);btn.href="#";btn.setAttribute("aria-label",t("newSpot"));btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9h-7v2h7v-2z" fill="currentColor"/></svg><span class="locLabel">'+t("spotsBtn")+'</span>';L.DomEvent.on(btn,"click",L.DomEvent.preventDefault);L.DomEvent.on(btn,"click",()=>{setSpotCreation(false);toggleSpotPanel()});return cn}});

function dotIcon(){
 /* A divIcon rather than a circleMarker so CSS can animate it: solid blue
    centre, plus a ring that swells and fades on a loop. */
 return L.divIcon({className:"userDotWrap",html:'<div class="userDotPulse"></div><div class="userDot"></div>',iconSize:[18,18],iconAnchor:[9,9]});
}
function paintTrackButtons(){
 trackButtons.forEach(b=>{
  b.classList.toggle("tracking",userTracking);
  b.setAttribute("aria-label",userTracking?t("trackingOn"):t("trackingOff"));
  const lb=b.querySelector(".locLabel");
  if(lb)lb.textContent=t("trackBtn");
 });
}
function placeDot(which,mapObj,lat,lon){
 if(!mapObj)return;
 if(!userDots[which]){
  userDots[which]=L.marker([lat,lon],{icon:dotIcon(),interactive:false,keyboard:false}).addTo(mapObj);
 }else{
  userDots[which].setLatLng([lat,lon]);
 }
}
function clearDot(which,mapObj){
 if(userDots[which]&&mapObj){try{mapObj.removeLayer(userDots[which])}catch(e){}}
 userDots[which]=null;
}
function applyFix(lat,lon){
 lastFix={lat,lon};
 addTrailPoint(lat,lon);
 placeDot("main",map,lat,lon);
 map.setView([lat,lon],map.getZoom(),{animate:true,duration:0.3});
 /* The sheet map only auto-pans while its sheet is actually open, so a fix
    arriving in the background doesn't yank a map nobody is looking at. */
 if(detailMap){
  placeDot("detail",detailMap,lat,lon);
  if(document.body.classList.contains("sheetOpen"))
   detailMap.setView([lat,lon],detailMap.getZoom(),{animate:true,duration:0.3});
 }
}
/* In the app the position comes from iOS over the trackLocation bridge: the
   web Geolocation API is not promised to a page on a custom scheme, and when
   it failed the button said Track was on with no dot and no word why. */
function trackError(denied){
 if(!userTracking)return;
 if(denied){stopTracking();toast(t("trackDenied"));return}
 if(!lastFix&&!trackWarned){trackWarned=true;toast(t("trackWaiting"))}
}
let trackWarned=false;
function startTracking(){
 const native=nativeBridge("trackLocation");
 if(!native&&!navigator.geolocation){toast(t("noLocDevice"));return}
 userTracking=true;trackWarned=false;paintTrackButtons();
 if(native){
  window.__nativeTrackFix=r=>{
   if(!userTracking||!r)return;
   if(r.ok)applyFix(r.lat,r.lon);else trackError(r.reason==="denied");
  };
  native.postMessage({on:true});
  return;
 }
 locationWatchId=navigator.geolocation.watchPosition(
  pos=>applyFix(pos.coords.latitude,pos.coords.longitude),
  err=>trackError(err.code===1),
  {enableHighAccuracy:true,maximumAge:0,timeout:10000}
 );
}
function stopTracking(){
 userTracking=false;paintTrackButtons();
 const native=nativeBridge("trackLocation");if(native)native.postMessage({on:false});
 if(locationWatchId!==null){navigator.geolocation.clearWatch(locationWatchId);locationWatchId=null}
 lastFix=null;
 clearDot("main",map);clearDot("detail",detailMap);
}
const LocationControl=L.Control.extend({
 options:{position:"bottomleft"},
 onAdd:function(m){
  const cn=L.DomUtil.create("div","leaflet-bar leaflet-control mapBarBtn");
  const btn=L.DomUtil.create("a","",cn);
  btn.href="#";
  btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l18-8-8 18-2-8-8-2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span class="locLabel"></span>';
  trackButtons.push(btn);
  L.DomEvent.on(btn,"click",L.DomEvent.preventDefault);
  L.DomEvent.on(btn,"click",()=>{userTracking?stopTracking():startTracking()});
  paintTrackButtons();
  return cn;
 }
});
/* Bottom-left stack, reading top to bottom: My Spots, Trails, Trail, Track.
   The two lists you open sit above the two switches you flick, and the
   switches sit nearest the thumb. Leaflet prepends in this corner, so the
   add order here is deliberately the reverse of the visible order. */
new SpotsControl().addTo(map);
new TrailControl().addTo(map);
new TrailToggleControl().addTo(map);
new LocationControl().addTo(map);
drawTrail("main",map);
drawSavedTrails("main",map);
drawSpots("main",map);
map.on("click",mapClickForSpot);
map.on("contextmenu",spotLongPress);
attachTapHold(map);

function lonToM(lon){return lon*20037508.34/180}
function latToM(lat){
 const y=Math.log(Math.tan((90+lat)*Math.PI/360))/(Math.PI/180);
 return y*20037508.34/180;
}
/* Shared by the main map's expand button and every lake sheet's.
   mtb-v1p: these declarations, the sheet-map state below and depthFt() were
   deleted by mistake in mtb-v1n along with the Save-for-offline code that
   sat beside them. app.js then threw at top level and nothing ran. */
const EXPAND_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
      COLLAPSE_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
let detailMap=null,detailMarker=null,detailBase=null;
/* Which lake the detail sheet is currently showing. */
let detailLakeKey=null;
/* Survey depths arrive in metres and are shown in whole feet. */
function depthFt(m){
 const n=Number(m);
 if(!Number.isFinite(n)||n<=0)return null;
 return Math.round(n*3.28084);
}
let detailContours=null;
function loadDetailContours(){
 if(detailContours){try{detailMap.removeLayer(detailContours)}catch(e){}detailContours=null}
 return;
}
let detailLakeObj=null;
let detailBaseKey=localStorage.getItem("sksl-sheet-basemap")||"map";
function applyDetailBase(){
 document.querySelectorAll(".detailBaseSwitch button").forEach(x=>x.classList.toggle("on",x.dataset.dbase===detailBaseKey));
 if(!detailMap)return;
 if(detailBase){try{detailMap.removeLayer(detailBase)}catch(e){}detailBase=null}
 const b=BASEMAPS[detailBaseKey]||BASEMAPS.map;
 if(b.url){
  detailBase=makeBaseLayer(b);
  detailBase.addTo(detailMap);
  detailBase.bringToBack&&detailBase.bringToBack();
 }
}
// A stored "depth" preference from before mb1k falls through to Map here.
function setDetailBasemap(key){
 if(!BASEMAPS[key])key="map";
 detailBaseKey=key;localStorage.setItem("sksl-sheet-basemap",key);
 applyDetailBase();
 if((BASEMAPS[key]||{}).contours){
  if(detailLakeObj)loadDetailContours(detailLakeObj);
 }else if(detailContours){
  try{detailMap.removeLayer(detailContours)}catch(e){}detailContours=null;
  try{detailMap.attributionControl.removeAttribution(t("bathyNote"))}catch(e){}
 }
}
function showDetailMap(l){
 if(!mapAvailable||!Number.isFinite(l.lat)||!Number.isFinite(l.lon))return;
 const host=$("detailMap");if(!host)return;
 try{
  /* detail() rebuilds the sheet's innerHTML on every open, which replaces the
     container this map was bound to. Reusing the instance would leave it
     drawing into a node no longer in the document — a grey box from the
     second lake onward. So: if the container has changed, tear the old one
     down properly and build against the new node. */
  if(detailMap&&detailMap.getContainer()!==host){
   try{detailMap.remove()}catch(e){}
   detailMap=null;detailMarker=null;detailBase=null;
   /* The old map took its dot with it; forget the stale reference or the
      next fix would try to move a marker that is no longer on any map. */
   userDots.detail=null;trailLines.detail=null;savedTrailLines.detail={};spotLines.detail={};
  }
  if(!detailMap){
   detailMap=L.map(host,{zoomControl:true,attributionControl:true,scrollWheelZoom:false});
   new SpotsControl().addTo(detailMap);
   new TrailControl().addTo(detailMap);
   new TrailToggleControl().addTo(detailMap);
   new LocationControl().addTo(detailMap);
   detailMap.on("click",mapClickForSpot);
   detailMap.on("contextmenu",spotLongPress);
   attachTapHold(detailMap);
  }
  /* The base layer is rebuilt on every open, not just when the map is first
     created -- it used to keep whatever layer it was born with for the rest
     of the session. Driven by the sheet's own detailBaseKey now, not the
     main map's choice: the sheet grew its own Map/Topo/Depth switch. */
  detailLakeObj=l;
  currentLakeForSpots=l;
  applyDetailBase();
  detailMap.setView([l.lat,l.lon],12);
  /* If tracking is already running, this sheet's map opens with the dot
     already in place rather than waiting for the next GPS fix. */
  if(userTracking&&lastFix)placeDot("detail",detailMap,lastFix.lat,lastFix.lon);
  drawTrail("detail",detailMap);
  drawSavedTrails("detail",detailMap);
  drawSpots("detail",detailMap);
  /* No lake marker on the sheet map. The sheet is already this one lake and
     the map opens centred on it, so the marker said nothing -- and being a
     blue-ish dot it competed with the live location dot, which is the one
     circle on a map that must never be ambiguous. Markers on the main
     Explore map are untouched: there, many lakes share a screen. */
  if(detailMarker){try{detailMap.removeLayer(detailMarker)}catch(e){}detailMarker=null}
  // A map created inside a hidden sheet measures itself as zero and renders a
  // grey box. Re-measure once the sheet is actually on screen.
  setTimeout(()=>{try{detailMap.invalidateSize()}catch(e){}},60);
  if((BASEMAPS[detailBaseKey]||{}).contours)loadDetailContours(l);
 }catch(e){ /* the map is a bonus here; the sheet's facts are the point */ }
}
const fmzLayer=L.geoJSON(null,{
 style:()=>({weight:2,fillOpacity:.06}),
 onEachFeature:(f,l)=>{l.bindPopup(`<a target="_blank" rel="noopener" href="${SK_ANGLERS_GUIDE}">Saskatchewan Anglers Guide</a>`)}
}).addTo(map);

/* ---------------------------------------------------------------------------
   Basemaps.

   A road basemap is the wrong basemap for finding water — lakes render as pale
   shapes and small ones vanish. Ontario publishes its own topographic tile
   cache, which draws lakes, rivers, wetlands and bush properly, under the same
   Open Government Licence the rest of the app's data uses.

   Deliberately NOT included: Esri World Imagery. Its terms require an ArcGIS
   licence and exclude commercial use, so it cannot ship in an App Store build
   however good the satellite view would look.
--------------------------------------------------------------------------- */
/* CARTO left this list in August 2026: their basemaps began demanding an API
   key, watermarking every unauthenticated tile, and the raster service the
   app used is being retired outright — so a key would only have postponed the
   same failure. A third-party credential baked into a shipped app is also
   exactly the kind of dependency the access-point work just removed. Both
   replacements below are keyless. */
const BASEMAPS={
 map:{
  label:"Map",
  // OpenStreetMap's own tile service: no key, no subdomain shards, no {r}
  // retina variant — plain XYZ. The attribution line is an OSM licence
  // requirement, same as the lodging card's.
  url:"https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  opts:{maxZoom:19,
        attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}
 },
 topo:{
  /* NRCan's Toporama replaced Ontario's own topographic cache here. Ontario's
     drew nicely but stopped dead at the provincial border, and it was one of
     two topo buttons doing the same job; Toporama covers the whole country,
     which also means this basemap carries over to a Manitoba build unchanged.
     Anyone whose stored preference was the old "canada" key falls back to Map
     through the guard in setBasemap. */
  label:"Topo",
  // NRCan's Toporama, a WMS rather than a tile cache — Leaflet renders it
  // through L.tileLayer.wms, hence the wms flag the two layer-construction
  // sites branch on. Layer name and PNG support confirmed from the service's
  // own GetCapabilities. Open Government Licence – Canada; the attribution
  // line is part of that licence, same as OSM's. Keyless, like everything
  // else this app talks to.
  wms:true,
  url:"https://maps.geogratis.gc.ca/wms/toporama_en",
  opts:{layers:"WMS-Toporama",format:"image/png",transparent:false,
        maxZoom:17,attribution:'Toporama &copy; Natural Resources Canada'}
 },
 /* MANITOBA: the "Depth" basemap was REMOVED in mb1k.

    It was the Map tiles plus contour lines fetched live from BATHY_URL --
    Ontario's LIO bathymetry service. At Manitoba coordinates that service
    returns nothing, so Depth rendered identically to Map except that below
    zoom 12 it told the angler to zoom in for depth and then showed nothing
    when they did. The lake sheet also DEFAULTED to it, so every lake opened
    on the dead basemap.

    Manitoba does publish contours, as Manitoba_Waterbody_Contours_VectorTile
    -- but that is a vector tile service, not a queryable table, so it is a
    map LAYER rather than a per-extent query. Different code path from
    Ontario's. If depth is wanted back, that is the way in; it is not a
    matter of swapping the URL. */
 /* "Plain" — no tile layer at all — was removed in v4z. It was meant as the
    offline fallback, but the app already bundles its data offline: search,
    stocking history, regulations, access points and catch logs all work with
    no signal on any basemap, so Plain rescued nothing. What it did do was
    render a grey rectangle that reads as a broken map — it fooled the app's
    own author three times in one evening, and an angler has less context to
    work from. The genuine offline case is answered where it belongs instead,
    by the notice below when tiles fail. */
};
let baseLayer=null,baseKey=localStorage.getItem("sksl-basemap")||"map";
// A stored "depth" preference from before mb1k is no longer a valid basemap.
if(!BASEMAPS[baseKey])baseKey="map";

/* Contours on the main map. Same source as the lake sheet's, but driven by the
   visible extent instead of one lake, so it needs a zoom floor: below z12 the
   query would ask for a slab of the province and return either nothing useful
   or far too much. The notice says so rather than leaving an empty map to be
   read as broken — the same courtesy the FMZ row already extends. */
const MAIN_CONTOUR_MIN_ZOOM=12;
let mainContours=null,mainContourToken=0;
function clearMainContours(){
 if(mainContours){try{map.removeLayer(mainContours)}catch(e){}mainContours=null}
}
function mapNotice(msg){
 const n=$("mapNotice");if(!n)return;
 if(msg){n.textContent=msg;n.classList.remove("hidden")}
 else n.classList.add("hidden");
}
/* MANITOBA: no-op since mb1k. No basemap sets contours:true any more, so this
   could never fire, but it referenced a translation key that was deleted with
   the Depth button -- and t() falls back to the KEY NAME on a miss, which
   would have printed "depthZoomIn" on the map. Left as an early return rather
   than deleted so the two provincial apps still diff cleanly. */
async function refreshMainContours(){clearMainContours();mapNotice("");return}
function setBasemap(key){
 if(!BASEMAPS[key])key="map";
 baseKey=key;localStorage.setItem("sksl-basemap",key);
 // Reflect the choice in the UI first: bailing out early when the map is
 // unavailable used to leave the buttons showing the wrong one.
 document.querySelectorAll(".baseSwitch button").forEach(x=>x.classList.toggle("on",x.dataset.base===key));
 if(!mapAvailable)return;
 if(baseLayer){map.removeLayer(baseLayer);baseLayer=null}
 const b=BASEMAPS[key];
 if(b.url){
  baseLayer=makeBaseLayer(b).addTo(map);
  baseLayer.bringToBack&&baseLayer.bringToBack();
  /* Tiles that never arrive used to leave an unexplained grey rectangle —
     the commonest way this map looks broken when it is merely offline. Say
     so, the way the Fisheries Management Zones row already does. One notice
     per failure, cleared as soon as any tile loads. */
  baseLayer.on("tileerror",()=>{if(!navigator.onLine||!baseLayer._tilesLoaded)mapNotice(t("tilesOffline"))});
  baseLayer.on("load",()=>{baseLayer._tilesLoaded=true;
   const n0=$("mapNotice");
   if(n0&&(n0.textContent===t("tilesOffline")||n0.textContent===t("tilesSlow")))mapNotice("")});
 }
 refreshMainContours();
 /* Topo and Depth pull live imagery from NRCan/OSM rather than shipping with
    the app, so the first look at a new area can sit on grey a beat longer
    than Map does. Said only after refreshMainContours has had its say --
    the zoom-floor notice for Depth takes priority -- and only if the tiles
    are still not in by the time someone would notice, so a cached repeat
    view stays silent. */
 if((key==="topo"||key==="depth")&&b.url){
  const layerAtSwitch=baseLayer;
  setTimeout(()=>{
   if(layerAtSwitch!==baseLayer||layerAtSwitch._tilesLoaded)return;
   const n=$("mapNotice");
   if(n&&n.classList.contains("hidden"))mapNotice(t("tilesSlow"));
  },350);
 }
}

/* The map used to sit wherever it was last dragged while the list below it
   showed something else entirely. It now frames whatever is in the results. */
function fitToResults(){
 if(!mapAvailable||!shown.length)return;
 const pts=shown.slice(0,400).filter(l=>l.lat&&l.lon).map(l=>[l.lat,l.lon]);
 if(!pts.length)return;
 const c=searchCentre();
 if(c&&(currentView==="recentnear"||committed.radius||committed.sort==="closest"||townOrigin))pts.push(c);
 try{
  if(pts.length===1)map.setView(pts[0],11);
  else map.fitBounds(L.latLngBounds(pts),{padding:[28,28],maxZoom:12});
 }catch(e){}
}

let userMarker=null;

/* ---------------------------------------------------------------------------
   Remembering where you are.

   userLoc lived only in memory, so every relaunch dropped it and the distance
   column silently disappeared until you granted location again. The last fix
   is now kept on the device and restored at startup, and if permission is
   already granted a fresh fix is fetched quietly in the background.

   Nothing is transmitted — this is the same coordinate the app already had,
   stored in the same place as your saved lakes.
--------------------------------------------------------------------------- */
const LOC_KEY="sksl-lastloc";
const LOC_MAX_AGE=1000*60*60*24*14;      // a fortnight; beyond that it is a guess

function rememberLocation(lat,lon){
 try{localStorage.setItem(LOC_KEY,JSON.stringify({lat,lon,at:Date.now()}))}catch(e){}
}

function restoreLocation(){
 try{
  const raw=localStorage.getItem(LOC_KEY);
  if(!raw)return false;
  const v=JSON.parse(raw);
  if(!v||typeof v.lat!=="number"||typeof v.lon!=="number")return false;
  if(Date.now()-(v.at||0)>LOC_MAX_AGE)return false;
  userLoc=[v.lat,v.lon];
  return true;
 }catch(e){return false}
}

/* One position from iOS. Several parts of the app can be waiting at once, so
   they queue and share the answer. quiet: never raises the permission prompt;
   iOS answers "quiet" when permission has not been given, which only concerns
   those who asked quietly. */
let locWaiters=[];
function nativeLocate(cb,quiet){
 locWaiters.push({cb,quiet:!!quiet});
 window.__nativeLocationResult=r=>{
  const only=!!(r&&r.reason==="quiet"),now=locWaiters.filter(w=>!only||w.quiet);
  locWaiters=locWaiters.filter(w=>only&&!w.quiet);
  now.forEach(w=>w.cb(r||{ok:false}));
 };
 nativeBridge("requestLocation").postMessage({quiet:!!quiet});
}

/* If the browser already holds the permission, refresh silently. No prompt is
   raised here — a cold launch should never interrogate the user. */
function refreshLocationQuietly(){
 if(nativeBridge("requestLocation")){
  nativeLocate(r=>{if(r.ok){userLoc=[r.lat,r.lon];rememberLocation(r.lat,r.lon);apply()}},true);
  return;
 }
 if(!navigator.geolocation)return;
 const go=()=>navigator.geolocation.getCurrentPosition(
   p=>{userLoc=[p.coords.latitude,p.coords.longitude];rememberLocation(userLoc[0],userLoc[1]);apply()},
   ()=>{},{maximumAge:1000*60*10,timeout:8000});
 if(navigator.permissions&&navigator.permissions.query){
  navigator.permissions.query({name:"geolocation"})
   .then(st=>{if(st.state==="granted")go()})
   .catch(()=>{});
 }
}
/* ---------------------------------------------------------------------------
   Species and life-stage names.

   These come out of Ontario's stocking table in English. They are also the
   words a francophone angler reads on every single card, so leaving them
   untranslated makes the French build look like a translation that gave up
   halfway. Twelve species, four stages — the names below follow the usage in
   Ontario's own French fisheries material.

   A species that is not in this table falls through unchanged, which is the
   right failure: an English name is honest, an invented French one is not.
------------------------------------------------------------------------- */
/* ---------------------------------------------------------------------------
   Forage species, and why they are hidden.

   Ontario's ARA survey records every fish a crew netted, which is the right
   thing for a fisheries dataset and the wrong thing for a lake sheet. A lake
   would list twenty chips and an angler would scroll past Iowa Darter,
   Blacknose Shiner and Creek Chub looking for Walleye.

   So the display drops three groups:

     FORAGE   minnows, shiners, dace, chubs, sticklebacks, sculpins, darters
              and the other small baitfish nobody drives two hours to catch.
     NOT_ANGLED  lampreys, gobies, ruffe, goldfish, alewife, gizzard shad.
              Not bait, but not a target either. Rainbow Smelt is deliberately
              NOT here — Ontario has a real spring dip-net fishery for it.
     ROLLUP   "Unidentifiable", "Sunfishes", "Moxostoma sp." and the rest of
              the family- and genus-level placeholders. These are not species.
              The card promises "tap one for its limits and season" and there
              is no season for Sander sp., so every one of these chips was a
              dead end.

   Carp, suckers, redhorse, bullheads, rock bass and bowfin all stay. The line
   is baitfish, not glamour.

   This is a DISPLAY filter only. Nothing is deleted from the data: the ARA
   record still holds every species, hasSpeciesData() can still see them, and
   the sheet says so when a filter empties a list.
--------------------------------------------------------------------------- */
const HIDDEN_SPECIES=new Set([
 /* Ontario v7j parity. Ontario hid 29 more survey-only names; Manitoba takes
    them all EXCEPT Goldeye and Mooneye. In Ontario those are incidental survey
    records; in Manitoba, Goldeye is a signature sport fish -- Winnipeg Goldeye
    is on restaurant menus -- and Mooneye is fished alongside it. Hiding them
    here would have been the mirror-Ontario mistake this app exists to avoid.
    Of the rest, only Quillback (29 lakes) and Bigmouth Buffalo (10) occur in
    Manitoba data, and neither is an angling target. */
 "Bigmouth Buffalo",
 "Black Buffalo",
 "Black Redhorse",
 "Blackfin Cisco",
 "Blue Pike",
 "Deepwater Cisco",
 "Fallfish",
 "Golden Redhorse",
 "Grass Carp",
 "Grass Pickerel",
 "Greater Redhorse",
 "Green Sunfish",
 "Lake Chubsucker",
 "Longnose Sucker",
 "Northern Hog Sucker",
 "Northern Sunfish",
 "Orangespotted Sunfish",
 "Pink Salmon",
 "Quillback",
 "River Redhorse",
 "Shorthead Redhorse",
 "Shortnose Cisco",
 "Silver Redhorse",
 "Sockeye Salmon",
 "Spotted Gar",
 "Spotted Sucker",
 "Warmouth",

 /* MANITOBA-ONLY, added mb1l. Manitoba's waterbody layer uses the species
    field for record-keeping notes as well as species, so these strings arrive
    as if they were fish and render as selectable chips. "No Info" alone sits
    on 310 of the 920 waterbodies -- it would be the third most common "species"
    in the app, ahead of Yellow Perch. Hiding them routes those lakes to the
    existing no-species empty state, which says the right thing. */
 /* SASKATCHEWAN-ONLY, sk-v1a. Small non-angling fish in the province's fish
    atlas under names the lists below do not already carry. */
 "Trout-Perch","Pearl Dace","Flathead Chub","Mountain Sucker","Chestnut Lamprey",
 "Western Silvery Minnow","Plains Minnow",

 "No Info","Unknown",
 "No angling species on record",
 "No angling speices on record",          // Saskatchewan's typo, present in the data

 /* MANITOBA-ONLY, added mb1l. Misspellings in Manitoba's own data. Each is a
    single record and each duplicates a species already listed, so they show as
    a second chip for a fish already on the lake, and the filter finds nothing
    when tapped. Corrected in the build script too -- these entries are the
    safety net for data already shipped. */
 "Northen Pike","Northern Oike","Raibow Trout","low Perch",
 "Brook trout","Arctic Charr","Sauger Lake Whitefish",

 /* Ontario parity, v6z. None of these occur in Manitoba's data; they are here
    so the two provinces share one list and the template stays diffable. */
 "Kiyi","Bloater","Shortjaw Cisco","Nipigon Cisco","Pygmy Whitefish",
 "Brindled Madtom","Northern Madtom","Topminnows","Goldfish x Carp",

 // Shiners
 "Common Shiner","Golden Shiner","Blacknose Shiner","Spottail Shiner","Mimic Shiner",
 "Emerald Shiner","Blackchin Shiner","Rosyface Shiner","Spotfin Shiner","Sand Shiner",
 "Bridle Shiner","Redfin Shiner","Silver Shiner","Striped Shiner","Ghost Shiner",
 "Pugnose Shiner","River Shiner","Notropis sp.","Luxilus sp.",
 // Dace
 "Northern Redbelly Dace","Finescale Dace","Northern Pearl Dace","Longnose Dace",
 "Blacknose Dace","Redside Dace","Chrosomus sp.","Chrosomus hybrids",
 "Northern Redbelly Dace x Finescale Dace","Finescale Dace x Northern Pearl Dace",
 "Northern Redbelly Dace x Northern Pearl Dace","Blacknose Dace x Creek Chub",
 "Common Shiner x Creek Chub",
 // Chubs
 "Creek Chub","Lake Chub","Hornyhead Chub","River Chub","Silver Chub","Gravel Chub",
 "Chub","Nocomis sp.","Semotilus sp.",
 // Minnows
 "Fathead Minnow","Bluntnose Minnow","Brassy Minnow","Eastern Silvery Minnow",
 "Pugnose Minnow","Central Mudminnow","Fathead Minnow x Bluntnose Minnow",
 // Sticklebacks
 "Brook Stickleback","Ninespine Stickleback","Threespine Stickleback",
 "Fourspine Stickleback","Sticklebacks",
 // Sculpins
 "Mottled Sculpin","Slimy Sculpin","Spoonhead Sculpin","Deepwater Sculpin",
 "Fourhorn Sculpin","Sculpins","Cottus sp.","COTTIDAE hybrids",
 // Darters and the small perches
 "Iowa Darter","Johnny Darter","Johnny Darter x Tesselated Darter","Tessellated Darter",
 "Rainbow Darter","Least Darter","River Darter","Blackside Darter","Fantail Darter",
 "Greenside Darter","Channel Darter","Eastern Sand Darter","Etheostoma sp.",
 "Logperch","Trout-Perch","Trout-Perches",
 // Other small forage
 "Banded Killifish","Brook Silverside","New World Silversides","Central Stoneroller",
 "Tadpole Madtom","Margined Madtom","Noturus sp.","Stonecat",
 "Alewife","Gizzard Shad","Herrings","Alosa sp.","Smelts",
 // Not angled
 "Silver Lamprey","Sea Lamprey","American Brook Lamprey","Northern Brook Lamprey",
 "Round Goby","Freshwater Tubenose Goby","Ruffe","Goldfish",
 // Family and genus placeholders — not species, no regulation to look up
 "Unidentifiable","Carps and Minnows","CYPRINIDAE hybrids","Suckers","Perches",
 "Sunfishes","Pikes","North American Catfishes","Whitefish subfamily",
 "Salmon and Trout subfamily","Grayling subfamily","Bowfins","Cods","Freshwater Eels",
 "Temperate Basses","Moxostoma sp.","Catostomus sp.","Lepomis sp.","Coregonus sp.",
 "Micropterus sp.","Sander sp.","Ictalurus sp.","Ameiurus sp.","Ictiobus sp.",
 "Rhinichthys sp.","Esox sp.","Salmo sp.","Pumpkinseed x Bluegill"
]);

/* The list an angler sees. Everything downstream — chips, filter wheels, map
   popups, search, the "+N" count — goes through this one function so the app
   can never show a species the filters cannot find. */
function anglerSpecies(list){
 return (list||[]).filter(s=>!HIDDEN_SPECIES.has(s));
}
/* The headline list for a lake card, map popup or detail sheet. Stocked
   species lead, because they are why the lake is in this app; surveyed
   species the filters can already find follow, deduplicated. A stocked
   lake used to show ONLY l.species here, which hid every surveyed species
   from view even though okSpecies() already searches both lists — v4j. */
function displaySpecies(l){
 const stocked=l.stocked?(l.species||[]):[];
 const seen=new Set(stocked);
 const surveyed=anglerSpecies(l.present).filter(s=>!seen.has(s));
 return stocked.concat(surveyed);
}
/* Why a visible list came back empty. The distinction matters: "no records"
   and "records we don't show you" are different facts, and telling an angler
   the wrong one about a lake they are about to drive to is exactly the kind of
   thing this app must not do. */
/* MANITOBA: NO_RECORD is checked before the forage test, and the order is the
   point. Manitoba writes "No Info" into the species field on 310 waterbodies.
   Those strings are hidden, so anglerSpecies() comes back empty and the old
   code fell through to "forage" -- telling the angler the lake holds baitfish
   only, when what Manitoba actually said was that nobody has looked. That is
   a different claim and an equally wrong one. */
const NO_RECORD=new Set(["No Info","Unknown","No angling species on record","No angling speices on record"]);
function speciesGap(list){
 const raw=list||[];
 if(!raw.length)return "none";                       // nobody has surveyed it
 if(anglerSpecies(raw).length)return "";             // something to show
 if(raw.every(s=>NO_RECORD.has(s)))return "none";    // Saskatchewan said "no record", not "forage"
 return raw.some(s=>/sp\.$|hybrids$|^Unidentifiable$|subfamily$|^Suckers$|^Perches$|^Sunfishes$|^Pikes$|^Herrings$|^Smelts$|^Sculpins$|^Sticklebacks$|Catfishes$|^Bowfins$|^Cods$|Eels$|Basses$/.test(s))
  ? "unidentified"                                   // surveyed, not keyed to species
  : "forage";                                        // surveyed, all baitfish
}

/* ---------------------------------------------------------------------------
   French species names.

   Every species the app can still display, so a French lake sheet never shows
   a stray English chip beside "Omble de fontaine". Names follow Ontario's own
   French fisheries material and the standard Quebec/CMFFA usage.

   The forage species above are absent on purpose: they are never rendered, so
   a French name for them would be dead weight — and the obscure dace and
   shiner names are exactly the ones worth not guessing at.
--------------------------------------------------------------------------- */
const SPECIES_FR={
 "Tiger Trout":"Truite tigrée","Cutthroat Trout":"Truite fardée","Kokanee":"Kokani",
 // Trout, char and salmon
 "Brook Trout":"Omble de fontaine","Brown Trout":"Truite brune","Rainbow Trout":"Truite arc-en-ciel",
 "Lake Trout":"Touladi","Aurora Trout":"Omble Aurora","Splake":"Truite moulac",
 "Arctic Char":"Omble chevalier","Atlantic Salmon":"Saumon atlantique",
 "Chinook Salmon":"Saumon quinnat","Coho Salmon":"Saumon coho","Pink Salmon":"Saumon rose",
 "Sockeye Salmon":"Saumon rouge","Arctic Grayling":"Ombre arctique",
 // Whitefish and ciscoes
 "Lake Whitefish":"Grand corégone","Round Whitefish":"Ménomini rond",
 "Pygmy Whitefish":"Corégone nain","Cisco":"Cisco de lac","Lake Herring (Cisco)":"Cisco de lac",
 "Shortjaw Cisco":"Cisco à mâchoires courtes","Blackfin Cisco":"Cisco à nageoires noires",
 "Shortnose Cisco":"Cisco à museau court","Deepwater Cisco":"Cisco de profondeur",
 "Nipigon Cisco":"Cisco de Nipigon","Bloater":"Cisco de fumage","Kiyi":"Cisco kiyi",
 // Pike and walleye
 "Northern Pike":"Grand brochet","Muskellunge":"Maskinongé",
 "Tiger Muskellunge":"Maskinongé tigré","Grass Pickerel":"Brochet vermiculé",
 "Walleye":"Doré jaune","Sauger":"Doré noir","Saugeye":"Doré hybride",
 "Blue Pike":"Doré bleu",
 // Bass, sunfish and crappie
 "Smallmouth Bass":"Achigan à petite bouche","Largemouth Bass":"Achigan à grande bouche",
 "Rock Bass":"Crapet de roche","White Bass":"Bar blanc","Striped Bass":"Bar rayé",
 "White Perch":"Baret","Pumpkinseed":"Crapet-soleil","Bluegill":"Crapet arlequin",
 "Green Sunfish":"Crapet vert","Northern Sunfish":"Crapet du nord",
 "Black Crappie":"Marigane noire","White Crappie":"Marigane blanche",
 "Yellow Perch":"Perchaude",
 // Catfish and bullheads
 "Brown Bullhead":"Barbotte brune","Yellow Bullhead":"Barbotte jaune",
 "Black Bullhead":"Barbotte noire","Channel Catfish":"Barbue de rivière",
 // Suckers and redhorse
 "White Sucker":"Meunier noir","Longnose Sucker":"Meunier rouge",
 "Northern Hog Sucker":"Suceur ballot","Spotted Sucker":"Suceur tacheté",
 "Lake Chubsucker":"Sucet de lac","Quillback":"Couette",
 "Black Buffalo":"Buffalo noir","Shorthead Redhorse":"Chevalier rouge",
 "Silver Redhorse":"Chevalier blanc","Greater Redhorse":"Chevalier jaune",
 "Golden Redhorse":"Chevalier doré","Black Redhorse":"Chevalier de rivière",
 "River Redhorse":"Chevalier de rivière",
 // Everything else still shown
 "Burbot":"Lotte","Lake Sturgeon":"Esturgeon jaune","American Eel":"Anguille d'Amérique",
 "Bowfin":"Poisson-castor","Longnose Gar":"Lépisosté osseux","Spotted Gar":"Lépisosté tacheté",
 "Freshwater Drum":"Malachigan","Mooneye":"Laquaiche argentée","Goldeye":"Laquaiche aux yeux d'or",
 "Rainbow Smelt":"Éperlan arc-en-ciel","Common Carp":"Carpe commune","Fallfish":"Ouitouche"
};
const STAGE_FR={
 "Yearlings":"Sujets d'un an","Yearling":"Sujet d'un an","Fingerlings":"Fretin",
 "Fingerling":"Fretin","Adult":"Adulte","Fry":"Alevins",
 "Adults":"Adultes","Catchables":"Taille capturable","Eyed Eggs":"Œufs embryonnés",
 "Eggs":"Œufs","Green Eggs":"Œufs verts","Adults and fingerlings":"Adultes et fretin"
};
function speciesLabel(v){return appLang==="fr"&&SPECIES_FR[v]?SPECIES_FR[v]:v}
/* ARA reports one of four thermal regimes. "Unknown" is a real value in the
   data, not a missing one, so it gets a label rather than being blanked. */
const THERMAL_FR={"Cold":"Eau froide","Cool":"Eau tempérée","Warm":"Eau chaude","Unknown":"Non déterminé"};
function thermalLabel(v){return appLang==="fr"&&THERMAL_FR[v]?THERMAL_FR[v]:v}
function stageLabel(v){return appLang==="fr"&&STAGE_FR[v]?STAGE_FR[v]:v}
function esc(v){return String(v??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]))}
function name(r){return r.Official_Waterbody_Name||r.Unoffcial_Waterbody_Name||"Unnamed waterbody"}
function num(v){return Number(v||0).toLocaleString(appLang==="fr"?"fr-CA":"en-CA",{maximumFractionDigits:0})}
function rad(x){return x*Math.PI/180}
function distance(a,b,c,d){const R=6371,x=rad(c-a),y=rad(d-b),q=Math.sin(x/2)**2+Math.cos(rad(a))*Math.cos(rad(c))*Math.sin(y/2)**2;return 2*R*Math.asin(Math.sqrt(q))}
function lakeKey(r){return String(r.Waterbody_Location_Identifier||"").trim()||[name(r),r.Geographic_Township,r.Latitude,r.Longitude].map(v=>String(v||"").trim().toLowerCase()).join("|")}
function mercatorToLatLon(x,y){
 const lon=x/20037508.34*180;
 let lat=y/20037508.34*180;
 lat=180/Math.PI*(2*Math.atan(Math.exp(lat*Math.PI/180))-Math.PI/2);
 return [lat,lon];
}
function pointInRing(lon,lat,ring){
 let inside=false;
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const xi=ring[i][0],yi=ring[i][1],xj=ring[j][0],yj=ring[j][1];
  const hit=((yi>lat)!=(yj>lat))&&(lon<(xj-xi)*(lat-yi)/(yj-yi)+xi);
  if(hit)inside=!inside;
 }
 return inside;
}
/* A GeoJSON Polygon's first ring is its outer boundary; every ring after that
   is a HOLE punched out of it. This used to test `.some()` across all of them,
   so a point sitting in a hole counted as inside — and township and zone
   outlines are full of holes, because a township enclosed by another is
   exactly that shape. It decided both the township on a lake card and, more
   seriously, which Fisheries Management Zone a lake is in, which is what the
   regulations link is built from. */
function pointInPolygon(lon,lat,rings){
 if(!rings||!rings.length)return false;
 if(!pointInRing(lon,lat,rings[0]))return false;      // outside the outer ring
 for(let i=1;i<rings.length;i++)
  if(pointInRing(lon,lat,rings[i]))return false;      // inside a hole
 return true;
}
function pointInGeometry(lon,lat,g){
 if(!g)return false;
 if(g.type==="Polygon")return pointInPolygon(lon,lat,g.coordinates);
 if(g.type==="MultiPolygon")return g.coordinates.some(poly=>pointInPolygon(lon,lat,poly));
 return false;
}
function fmzForLake(l){
 const f=fmzFeatures.find(f=>pointInGeometry(l.lon,l.lat,f.geometry));
 return f&&f.properties?Number(f.properties.FISHERIES_MANAGEMENT_ZONE_ID):null;
}
/* MANITOBA: disabled. This backfilled an Ontario FMZ number onto every lake.
   Manitoba does not use Ontario's zones and nothing in this app reads fmz
   any more. */
function assignFMZ(){return}
async function loadFMZ(show=true){
 // MANITOBA: disabled. FMZ_API serves ONTARIO zone boundaries, the wrong
 // shapes on a Manitoba map. NOTE: an earlier version of this comment said
 // Manitoba lakes "already carry a real zone number ... so the pill is
 // correct". That was wrong and it is what let Ontario limits through --
 // Manitoba ZONE 14/15 collided with Ontario FMZ 14/15. The pill is gone.
 return;
}
function renderFMZ(){
 fmzLayer.clearLayers();
 if($("showFMZ").checked&&fmzLoaded)fmzLayer.addData(fmzFeatures);
}
function pick(a,names){
 for(const n of names) if(a[n]!==undefined&&a[n]!==null&&String(a[n]).trim()!=="") return a[n];
 return null;
}
async function queryAll(url,fields="*"){
 let all=[],offset=0,guard=0;
 while(true){
  const p=new URLSearchParams({where:"1=1",outFields:fields,returnGeometry:"false",f:"json",resultOffset:String(offset),resultRecordCount:"2000"});
  const j=await fetch(url+"?"+p).then(r=>r.json());
  if(j.error)throw Error(j.error.message);
  const batch=(j.features||[]).map(x=>x.attributes||{});all.push(...batch);
  if(batch.length<2000||!j.exceededTransferLimit)break;
  offset+=batch.length;if(++guard>100)break;
 }
 return all;
}
async function loadObservedSpecies(){
 // MANITOBA: disabled. SURVEY_API and CAUGHT_API are Ontario Fish
 // ON-Line. Manitoba's bundled waterbodies file already carries SPECIES
 // per waterbody, so this would be a network round trip for data the app
 // already has offline — the exact trap that got the live access layer
 // pulled in v3o.
 return;
}
function normName(s){return String(s||"").toLowerCase().replace(/\([^)]*\)/g," ").replace(/\b(lake|lac|river|rivière|reservoir|réservoir)\b/g," ").replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ")}
/* Fish consumption advisories: 11 MB, and the single most expensive thing the
   app touches.

   It used to be fetched at startup and then matched like this:

       lakes.forEach(l => l.advisoryMatches =
         advisoryLocations.filter(a => normName(a.name) === normName(l.name)));

   That is 10,948 lakes × 2,799 advisory locations = 30.6 million normName()
   calls, each doing string work, all on the main thread immediately after
   load. On a phone that froze the app for twenty seconds or more — the splash
   would leave on time and the menus would then be unresponsive, which is
   exactly what it looked like from the outside.

   Two changes. The matching is now a single Map lookup per lake — O(n+m)
   rather than O(n×m), about 14,000 operations instead of 30 million. And the
   file is no longer fetched at startup at all: nothing on the search screen
   uses it. It is only needed by the advisory panel inside a lake sheet, so it
   loads the first time someone opens one. */
/* MANITOBA: consumption advisories are GONE, not relabelled.

   Ontario's Guide to Eating Ontario Fish ships a per-waterbody database with
   meal counts by species and fish length. This app matched a lake to it by
   EXACT NAME. 123 Manitoba lake names collide with an Ontario advisory
   location -- Manitoba's Clear Lake was being given the advisory for Clear
   Lake in Peterborough County, 1,500 km away, complete with meals-per-month
   numbers. Nobody could have told from the screen that it was the wrong lake.

   Manitoba has no equivalent per-waterbody database. It publishes general
   mercury guidance and named advisories (Schist Lake selenium, the Nelson and
   Winnipeg river systems) as prose, not as data. So this app gives no per-lake
   consumption number at all and sends people to Manitoba's own page. */
let advisoryPromise=null;
function ensureAdvisories(){
 if(advisoryPromise)return advisoryPromise;
 advisoryPromise=Promise.resolve(false);
 return advisoryPromise;
}
function advisoryPanel(){
 return `<p>${t("advMbNote")}</p>
  <a class="secondaryAction" target="_blank" rel="noopener" href="${SK_FISHING_HOME}">${t("advOpenGuide")}</a>`;
}
function wireAdvisory(){}

/* ---------------------------------------------------------------------------
   Where the stocking table comes from.

   It used to come from the live ArcGIS API on every cold open: 12,000-odd
   records, every field, before the user had asked for anything. Invisible on
   wifi; a spinner and a chunk of cellular data on a weak signal; and with no
   signal at all, an app with no stocking data whatsoever — which is a strange
   state for something whose whole argument is that it works at the lake.

   Now it is a bundled file like every other dataset here, built by
   tools/build-stocking.py. The API is still available, but only when the user
   asks for it from Settings.

   If the file has not been built, we fall back to the API exactly as before,
   so a fresh checkout still works before anyone has run the tool. --------- */

let stockingBuilt="";     // snapshot date, shown in the UI so it never looks live

/* The bundled file shortens its keys to halve the size. Expand them back to
   the names the rest of the app already uses, so nothing downstream changes. */
function expandStocking(payload){
 const map=payload.fields||{};
 return (payload.rows||[]).map(r=>{
  const out={};
  for(const k in r)out[map[k]||k]=r[k];
  return out;
 });
}

async function loadBundledStocking(){
 const r=await fetch("saskatchewan-stocking.json");
 if(!r.ok)throw Error("not built");
 const j=await r.json();
 if(!Array.isArray(j.rows)||!j.rows.length)throw Error("empty");
 stockingBuilt=j.built||"";
 return expandStocking(j);
}

/* MANITOBA (mtb-v1p): there is no live stocking fetch. The one inherited
   from Ontario still pointed at Ontario's service, so "Check for new
   stockings" replaced every Manitoba record with Ontario's. The bundled file
   is the only source; if it fails to load the error screen says so. */

/* Fades the splash and then removes it from the layout, so a transparent
   full-screen layer is not left swallowing every tap. Safe to call twice.

   The floor exists because the data usually arrives in well under a second on
   a warm cache, and the artwork was flashing past faster than it could be
   read. This holds it for a minimum, measured from page load rather than from
   the call, so a slow load is never made slower — the wait is only ever the
   remainder, and is zero when loading already took longer than the floor.

   Five seconds, per Richard. Long for a splash by most standards, but this
   one carries a warning worth reading, and the data genuinely is still
   arriving behind it. */
const SPLASH_MIN_MS=2000;
const splashShownAt=Date.now();
/* A version stamp in the corner of the splash. It exists because "the old
   picture is still showing" and "it is still slow" are the same bug seen
   twice — a stale cached app.js — and there was no way to tell from the
   outside which build was actually running. Now there is: read the corner. */
document.addEventListener("DOMContentLoaded",()=>{
 const v=document.getElementById("splashVer");
 if(v)v.textContent=APP_VERSION;
 /* The caption shows the lake count, but the number is never hardcoded —
    v4g's "10,948" was baked into the artwork and survived two releases of
    string fixes. The count comes from the last successfully loaded index
    (localStorage), then updates live the moment this launch's index lands.
    First-ever run has no count yet and says "Loading Ontario lakes…". */
 const sm=document.getElementById("splashMsg");
 if(sm){const c=Number(localStorage.getItem("sksl-lakecount")||0);
  sm.textContent=c>0?t("splashCount").replace("{n}",num(c)):t("splashLoading");}
 // The bar fills once, left to right, and reaches 100% exactly as the splash
 // ends. The duration comes from SPLASH_MIN_MS rather than being repeated in
 // the CSS — the suite has caught this kind of paired constant drifting three
 // times already, so this pair is kept from existing at all.
 const bar=document.querySelector("#splash .splashBar i");
 if(bar)bar.style.animationDuration=SPLASH_MIN_MS+"ms";
});
let splashHiding=false;
function hideSplash(){
 const sp=document.getElementById("splash");
 if(!sp||splashHiding)return;
 splashHiding=true;
 const remaining=Math.max(0,SPLASH_MIN_MS-(Date.now()-splashShownAt));
 setTimeout(()=>{
  sp.classList.add("done");
  setTimeout(()=>{try{sp.remove()}catch(e){}},600);
 },remaining);
}
/* The splash comes down on a timer, not when the data is ready.

   It used to wait for afterStockingLoaded(), and v3b awaits both 2 MB
   datasets before exposing anything — so on a phone that was ten to fifteen
   seconds behind a fish. Nobody should stare at a splash screen to be told
   the app is working.

   The app underneath is safe to show empty because it already says so
   honestly: the count reads "Loading…", and the results area reads
   "Loading…" too, because searchPrompt falls back to it whenever there are
   no lakes yet. Searching early returns emptyNoDataYet, which is true. What
   v3b actually forbade was showing a PARTIAL lake list as if it were
   complete; showing an empty one that says it is still loading is a
   different thing, and the honest one. */
setTimeout(hideSplash,SPLASH_MIN_MS);

function afterStockingLoaded(){
 buildLakes();
 // Search must always use one complete lake collection.  Merge Ontario's
 // full waterbody index before the first dashboard/filter/search render.
 if(waterbodiesLoaded)mergeWaterbodies();
 updateDashboard();buildFilters();
 if(!restoreLastSearch())apply();
 loadFMZ(false).then(()=>apply());
 loadObservedSpecies();loadFullRegulations();loadTripData();loadSpeciesArt();
 openLakeFromHash();

}

async function load(){
 $("count").textContent=t("loadingData");
 // The splash leaves after a second, so this screen is what people look at
 // while the two datasets land. It has to say what it is doing.
 if($("results"))$("results").innerHTML=`<div class="record searchPrompt">
  <b>${t("loadingData")}</b><span>${t("loadingSub")}</span>
  <div class="splashBar mini" aria-hidden="true"><i></i></div></div>`;
 ["statLakes","statRecords","statSpecies","statLatest"].forEach(id=>{const el=$(id);if(el)el.textContent="…"});
 try{
  // Load both core datasets together.  Do not expose a temporary stocked-only
  // lake list: that was the source of the startup/species-search inconsistency.
  const waterPromise=beginWaterbodies();
  let all;
  all=await loadBundledStocking();
  const fullIndex=await waterPromise;
  if(!fullIndex||!fullIndex.length)throw new Error("Saskatchewan lake database unavailable");
  rows=all.filter(x=>x.Latitude&&x.Longitude);
  waterbodies=fullIndex;
  waterbodiesLoaded=true;waterbodiesState="ready";
  // Remember the real count for the next launch's splash, and correct this
  // splash on the spot if it is still up (first run, or the index grew).
  try{localStorage.setItem("sksl-lakecount",String(fullIndex.length))}catch(_){}
  const sm2=document.getElementById("splashMsg");
  if(sm2&&!splashHiding)sm2.textContent=t("splashCount").replace("{n}",num(fullIndex.length));
  afterStockingLoaded();
 }catch(e){
  waterbodiesLoaded=false;waterbodiesState="unavailable";
  $("results").innerHTML=`<div class="error"><b>${t("dbLoadErrTitle")}</b><br>${t("dbLoadErrBody")}</div>`;
  $("count").textContent="Unavailable";
  ["statLakes","statRecords","statSpecies","statLatest"].forEach(id=>{const el=$(id);if(el)el.textContent="—"});
  toast(t("dbLoadToast"));
  hideSplash();   // the failure screen is the thing to show, not the artwork
 }
}


/* ---------------------------------------------------------------------------
   Waterbodies that are not stocked.

   The app used to be built purely from the stocking table, so a lake only
   existed if it had been stocked — Moira, Rice and every other self-sustaining
   fishery in the province were simply missing.

   manitoba-waterbodies.json is Manitoba's Waterbody Data, flattened
   by tools/build-waterbodies.py: name, centre point, recorded species, depth.
   WATERBODY_LID joins it to the stocking table, so a stocked lake gains its
   full species list and everything else arrives as a new, unstocked lake.

   The file is optional. If it has not been built the app behaves exactly as
   before rather than failing.
--------------------------------------------------------------------------- */
let waterbodies=[],waterbodiesLoaded=false;
/* "loading" until the index resolves either way. Drives the note that stops a
   half-loaded search from looking like a complete one. */
let waterbodiesState="loading";
/* Lakes the text and distance matched but the species or year wheel removed. */
let suppressedByWheels=0;
/* SASKATCHEWAN (sk-v1b). About 5,200 of the 7,289 waters in the province's
   inventory have nothing on record but a name and a point: never stocked, no
   species in the fish atlas, no special regulation. On a phone they buried
   the useful waters -- a search near Saskatoon was mostly cards reading "Not
   stocked, No species recorded". They are left out of a list by default.

   Three things keep that honest:
   - a typed search still finds them, so a water somebody knows by name is
     never missing;
   - My Lakes never hides a saved water;
   - the list says how many were left out and offers them back in one tap.
   The choice is remembered. */
let showEmptyWaters=false,hiddenEmpty=0;
try{showEmptyWaters=localStorage.getItem("sksl-show-empty")==="1"}catch(e){}
function hasRecord(l){return !!(l.stocked||(l.present||[]).length||l.specialReg)}
function setShowEmpty(on){
 showEmptyWaters=!!on;
 try{localStorage.setItem("sksl-show-empty",showEmptyWaters?"1":"0")}catch(e){}
 apply();
}
function emptyWatersNote(){
 if(currentView==="favorites"||currentView==="trips")return "";
 const line=(msg,n,btn)=>`<div class="record indexNote emptyNote"><span>${t(msg).replace("{n}",num(n))}</span><button type="button" id="toggleEmpty">${t(btn)}</button></div>`;
 if(hiddenEmpty)return line("emptyHidden",hiddenEmpty,"emptyShow");
 if(showEmptyWaters){
  const n=shown.reduce((c,l)=>c+(hasRecord(l)?0:1),0);
  if(n)return line("emptyShown",n,"emptyHide");
 }
 return "";
}

/* The 2.2 MB lake index used to be requested only after the stocking file had
   arrived and been built into lakes. Until it landed the app held about 2,100
   stocked lakes and nothing else, so any search in that window came back
   stocked-only — and on a phone over cellular that window is seconds, not
   milliseconds. Reported by Trevor, who searched inside it.

   The request now starts at the same moment as the stocking one and is
   awaited when there is something to merge it into. Two parallel fetches
   instead of two sequential ones, for no extra work. */
let waterbodiesPromise=null;
function beginWaterbodies(){
 if(waterbodiesPromise)return waterbodiesPromise;
 waterbodiesPromise=fetch("saskatchewan-waterbodies.json")
  .then(r=>{if(!r.ok)throw new Error("not built");return r.json()})
  .then(j=>j.waterbodies||[])
  .catch(()=>null);
 return waterbodiesPromise;
}

async function loadWaterbodies(){
 try{
  const list=await beginWaterbodies();
  if(!list)throw new Error("not built");
  waterbodies=list;
  waterbodiesLoaded=true;waterbodiesState="ready";
  try{localStorage.setItem("sksl-lakecount",String(list.length))}catch(_){}
  mergeWaterbodies();
  buildFilters(true);
  // A saved species may only exist in the wheel after the merge, so try the
  // restore again here; restoreLastSearch() runs at most once either way.
  if(!restoreLastSearch())apply();
 }catch(e){
  /* Not built, or offline before it was ever cached. This used to fail
     silently, which meant the app quietly held a fifth of Ontario's lakes
     with nothing on screen to say why — the same "present but invisible"
     failure as the sort bug, and just as indistinguishable from "these lakes
     do not exist". It says so now. */
  waterbodiesLoaded=false;waterbodiesState="unavailable";
  apply();
 }
}

/* ---------------------------------------------------------------------------
   Trip data: where a lake actually is, and where you could stay near it.

   Two optional files, both built once a year on a machine with a network and
   committed like the waterbody index:

   saskatchewan-places.json  tools/build-sk-places.py — Saskatchewan
                         communities from the Canadian Geographical Names
                         Data Base (Natural Resources Canada, Open Government
                         Licence - Canada). Lets the sheet say "12 km N of
                         Big River" instead of leaving a coordinate to speak
                         for itself. Its "pop" is a size class, not a census
                         count: see the tool.
   saskatchewan-nearby.json / saskatchewan-access.json  tools/build-sk-nearby.py
                         — campgrounds, motels, lodges, and boat launches
                         and cabins from OpenStreetMap (ODbL). The lake sheet
                         lists anything within NEARBY_KM.

   Both are optional, and both fail the same way the waterbody index does:
   silently. Missing files mean the cards simply do not render.
--------------------------------------------------------------------------- */
/* sk-v1g: 25, not Manitoba's 10. Saskatchewan's distances are longer and its
   OpenStreetMap coverage thinner: at 10 km only 193 of the 640 stocked waters
   had anywhere to stay listed; at 25 km, 437 do. */
/* ---------------------------------------------------------------------------
   Camping (v7r).

   The lake sheet has always answered "where can I stay near this lake?".
   This is the same question asked from the other end: start from a
   provincial park and see the waters Saskatchewan has stocked around it.

   Everything a park card says about fishing is worked out here, from the
   stocking data the app already carries, every time it is drawn -- nothing
   is stored, so the numbers move whenever the stocking file is rebuilt.
   The park file itself (saskatchewan-parks.json) holds a name and a location and
   nothing that goes out of date: fees, seasons and facilities are Saskatchewan
   Parks' to publish, and each park page links there instead of copying them.

   Declared up here, ahead of detail(), because detail() calls parksCard().
--------------------------------------------------------------------------- */
const PARK_KM_CHOICES=[15,35,60], PARK_KM_DEFAULT=35;
const PARK_LAKE_KM=60;              // how far from a lake a park may be and still be listed on its sheet
const PARK_RECENT_YEARS=4;          // "recently stocked" = the newest year in the data and the three before it
const PARKS_HOME="https://parks.saskatchewan.ca/";
/* Sask Parks nightly camping fees are flat across the province, by site
   type. From the Sask Parks camping season guide for 2026 (full service $49,
   electric $35, non-electric $20, economy $18; reservation fee $12 a
   campsite) and the park entry permit prices in the same guide (daily $11).
   The province said nightly fees were unchanged for 2026. Checked on the date
   below. After "to" the app stops showing them rather than showing last
   season's prices.
   TO UPDATE each spring: change the numbers, "season", "to" and "checked". */
const PARK_FEES={to:"2027-03-31",checked:"2026-12-27",season:"2026",eco:18,non:20,elec:35,full:49,reservation:12,entry:11};
function parkFeesCurrent(now){
 const d=now||new Date(),p2=n=>String(n).padStart(2,"0");
 return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())<=PARK_FEES.to;
}
function campMoney(n){const r=Math.round(n);return appLang==="fr"?r+"\u00a0$":"$"+r}
function campFeeDate(iso){
 const [y,m,d]=iso.split("-").map(Number);
 return new Date(y,m-1,d).toLocaleDateString(appLang==="fr"?"fr-CA":"en-CA",{year:"numeric",month:"long",day:"numeric"});
}
function parkFeeCell(){return campMoney(PARK_FEES.eco)+"\u2013"+campMoney(PARK_FEES.full)}
function parkFeeNote(){
 if(!parkFeesCurrent())return `<p class="microcopy campNote parkFeeNote">${t("campFeeStale")}</p>`;
 return `<p class="microcopy campNote parkFeeNote">${t("campFeeNote")
  .replace("{season}",PARK_FEES.season).replace("{eco}",campMoney(PARK_FEES.eco)).replace("{non}",campMoney(PARK_FEES.non))
  .replace("{elec}",campMoney(PARK_FEES.elec)).replace("{full}",campMoney(PARK_FEES.full))
  .replace("{res}",campMoney(PARK_FEES.reservation)).replace("{entry}",campMoney(PARK_FEES.entry))
  .replace("{checked}",campFeeDate(PARK_FEES.checked))}</p>`;
}
let parks=[],parksLoaded=false,parksBuilt="";
/* Always "lakes" at launch, on purpose: it is never saved, so the app opens
   on the lake search every time no matter where it was left. */
let exploreMode="lakes";            // "lakes" | "camping" -- which half of Explore is showing
let campState={km:PARK_KM_DEFAULT,sort:"near",sp:"",open:null,q:""};
let parkMap=null;
/* v8e: the park map gets the lake map's Map/Topo tabs and full-screen button.
   No Depth tab: depth contours belong to a lake, not to a park. The choice is
   kept for the session only. Own class names (parkMapBlock, parkBaseSwitch,
   parkMapExpand) because the lake sheet's handlers look their block up by
   class and its sheet stays in the page while a park is open. */
let parkBaseKey="map",parkBase=null,parkBounds=null;
function applyParkBase(){
 document.querySelectorAll(".parkBaseSwitch button").forEach(x=>x.classList.toggle("on",x.dataset.pbase===parkBaseKey));
 if(!parkMap)return;
 if(parkBase){try{parkMap.removeLayer(parkBase)}catch(e){}parkBase=null}
 parkBase=makeBaseLayer(BASEMAPS[parkBaseKey]||BASEMAPS.map);
 parkBase.addTo(parkMap);
 parkBase.bringToBack&&parkBase.bringToBack();
}
function setParkBasemap(key){
 parkBaseKey=(key==="topo")?"topo":"map";
 applyParkBase();
}
function setParkFull(on){
 const block=document.querySelector(".parkMapBlock"),btn=document.querySelector(".parkMapExpand");
 if(!block||!btn)return;
 block.classList.toggle("isFull",on);
 btn.innerHTML=on?COLLAPSE_ICON:EXPAND_ICON;
 btn.setAttribute("aria-label",on?t("closeMap"):t("expandMap"));
 if(parkMap)setTimeout(()=>{try{parkMap.invalidateSize();if(parkBounds)parkMap.fitBounds(parkBounds,{padding:[8,8]})}catch(e){}},80);
}
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"&&document.querySelector(".parkMapBlock.isFull"))setParkFull(false);
});

/* Saved parks (v8c). The same idea as a saved lake: a star, nothing more.
   Kept under its own key and, like saved lakes, copied to the Documents file
   and into "Save a backup" (see DURABLE_KEYS, exportMyData, importMyData).
   The buttons use the class "pstar", NOT "star": render() binds every .star
   to the lake toggle, which would file a park under saved lakes. */
let favoriteParks=new Set(storedJSON("sksl-fav-parks",[]));
function reloadFavParks(){try{favoriteParks=new Set(storedJSON("sksl-fav-parks",[]))}catch(e){}}
function parkStar(id,big){
 const on=favoriteParks.has(id);
 return `<button type="button" class="${big?"bigstar ":""}pstar${on?" saved":""}" data-favpark="${esc(id)}" aria-label="${t("campFavAria")}" aria-pressed="${on}">${on?"\u2605":"\u2606"}</button>`;
}
function paintParkStars(){
 document.querySelectorAll("[data-favpark]").forEach(b=>{
  const on=favoriteParks.has(b.dataset.favpark);
  b.classList.toggle("saved",on);b.textContent=on?"\u2605":"\u2606";b.setAttribute("aria-pressed",String(on));
 });
}
function toggleFavPark(id){
 if(!id)return;
 favoriteParks.has(id)?favoriteParks.delete(id):favoriteParks.add(id);
 storeSave("sksl-fav-parks",JSON.stringify([...favoriteParks]));
 durableSoon();
 paintParkStars();
 if(currentView==="favorites")renderFavParks();
}
/* One park card, used by the Camping list and by My Parks. */
function parkCardHtml(x,km,sp,cutoff,centre){
 const head=x.top.length?esc(x.top.slice(0,3).map(speciesLabel).join(" \u2022 "))+(x.top.length>3?` <span class="more">+${x.top.length-3}</span>`:""):"";
 const where=x.away!=null&&centre?`<span class="dist">${kmLabel(x.away)} ${bearingLabel(centre[0],centre[1],x.p.lat,x.p.lon)}</span>`:"";
 return `<article class="record parkCard" data-park="${esc(x.p.id)}"><div class="topline"><div><h4>${esc(parkFullName(x.p))}</h4>${parkAreaLine(x.p)?`<div class="parkArea">${esc(parkAreaLine(x.p))}</div>`:""}${head?`<div class="species">${head}</div>`:""}</div><div class="cardactions"><span class="pill parkPill${x.n?"":" none"}">${num(x.n)}</span>${parkStar(x.p.id)}${CAMP_CHEVRON}</div></div><div class="meta">${where}<span>${esc(campCountLine(x.n,km,sp,cutoff))}</span></div></article>`;
}
function parkSummary(p,km,sp,centre){
 const near=lakesNearPark(p,km,sp);
 const tally=new Map();
 near.forEach(x=>x.spp.forEach(s=>tally.set(s,(tally.get(s)||0)+1)));
 const top=[...tally.entries()].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).map(e=>e[0]);
 return {p,n:near.length,top,away:centre?distance(centre[0],centre[1],p.lat,p.lon):null};
}
/* My Lakes also lists the parks that have been starred. Empty (and so
   invisible) until there is one. */
function renderFavParks(){
 const el=$("favParks");if(!el)return;
 const saved=parksLoaded&&lakes.length?parks.filter(p=>favoriteParks.has(p.id)):[];
 if(!saved.length){el.innerHTML="";return}
 const rc=recentlyStocked(),centre=userLoc;
 const list=saved.map(p=>parkSummary(p,PARK_KM_DEFAULT,"",centre));
 list.sort((a,b)=>(centre?a.away-b.away:0)||a.p.name.localeCompare(b.p.name));
 el.innerHTML=`<div class="sectiontitle"><h3>${t("myParks")}</h3><span>${num(list.length)} ${t(list.length===1?"campParkOne":"campParkMany")}</span></div>
 <div class="results campList">${list.map(x=>parkCardHtml(x,PARK_KM_DEFAULT,"",rc.cutoff,centre)).join("")}</div>`;
 el.querySelectorAll("[data-park]").forEach(c=>c.onclick=e=>{if(e.target.closest("[data-favpark]"))return;openParkFromLake(c.dataset.park)});
}

/* A few entries are not "X Provincial Park" (an interprovincial park, a
   recreation site): those carry their full name. */
function parkFullName(p){return p.full||t("campParkName").replace("{name}",p.name)}
/* A park whose campgrounds are far apart (Algonquin) is listed once per
   campground area; this is the line that tells the entries apart. */
function parkAreaLine(p){return p.area?t("campNearArea").replace("{area}",p.area):(p.town||"")}
function kmLabel(km){return (km<10?km.toFixed(1):String(Math.round(km)))+" km"}

/* Waters with a stocking record in the recent window. Rebuilt only when the
   lake list changes, because every park card asks for it. */
let _recentStocked={stamp:"",list:[],cutoff:0};
function recentlyStocked(){
 const stamp=lakes.length+"|"+rows.length;
 if(_recentStocked.stamp===stamp)return _recentStocked;
 let newest=0;
 for(const l of lakes){if(l.stocked&&(l.latestYear||0)>newest)newest=l.latestYear}
 const cutoff=newest?newest-(PARK_RECENT_YEARS-1):0;
 const list=lakes.filter(l=>l.stocked&&isFinite(l.lat)&&isFinite(l.lon)&&(l.latestYear||0)>=cutoff);
 _recentStocked={stamp,list,cutoff};
 return _recentStocked;
}
function recentSpeciesOf(l,cutoff){
 return [...new Set(l.records.filter(r=>Number(r.Stocking_Year)>=cutoff).map(r=>r.Species).filter(Boolean))].sort();
}
/* Straight-line, like every other distance in the app. The box test first
   keeps this cheap enough to run for every park on every redraw. */
function lakesNearPark(p,km,sp){
 const rc=recentlyStocked(),out=[];
 const dLat=km/111+0.02,dLon=km/(111*Math.cos(rad(p.lat)))+0.02;
 for(const l of rc.list){
  if(Math.abs(l.lat-p.lat)>dLat||Math.abs(l.lon-p.lon)>dLon)continue;
  const d=distance(p.lat,p.lon,l.lat,l.lon);
  if(d>km)continue;
  const spp=recentSpeciesOf(l,rc.cutoff);
  if(sp&&!spp.includes(sp))continue;
  out.push({l,km:d,spp});
 }
 return out.sort((a,b)=>a.km-b.km);
}
function campSpeciesChoices(){
 const rc=recentlyStocked(),set=new Set();
 rc.list.forEach(l=>recentSpeciesOf(l,rc.cutoff).forEach(s=>set.add(s)));
 return [...set].sort((a,b)=>speciesLabel(a).localeCompare(speciesLabel(b)));
}
function campCountLine(n,km,sp,cutoff){
 if(n===0)return sp
  ?t("campNoneSp").replace("{species}",speciesLabel(sp)).replace("{km}",km).replace("{year}",cutoff)
  :t("campNone").replace("{km}",km).replace("{year}",cutoff);
 return t(n===1?"campWatersOne":"campWatersN").replace("{n}",num(n)).replace("{km}",km);
}
/* The same pills, icons and sort row as the lake search, built from the same
   classes (.filters / .fpill / .sortField), so the two halves of Explore
   cannot drift apart in look. */
const CAMP_ICON_FISH='<svg viewBox="0 0 24 24"><path d="M15.2 12c0 2.8-3 5.1-6.3 5.1-2.4 0-4.7-1.3-5.9-2.8a.6.6 0 0 1 0-.8c1.2-1.5 3.5-2.8 5.9-2.8 3.3 0 6.3 2.4 6.3 5.1Z" transform="translate(0 -2.4)"/><path d="m15.1 10.9 5-3.1v9.4l-5-3.1"/></svg>';
const CAMP_ICON_PIN='<svg viewBox="0 0 24 24"><path d="M12 21s6.5-6.1 6.5-10.3A6.5 6.5 0 0 0 5.5 10.7C5.5 14.9 12 21 12 21Z"/><circle cx="12" cy="10.5" r="2.4"/></svg>';
/* The arrow at the right of a card: the usual iPhone sign for "tap to open". */
const CAMP_CHEVRON='<span class="campChev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></span>';
const CAMP_ICON_TENT='<svg viewBox="0 0 24 24"><path d="M2.5 19.5 8.5 6l11 2.5 2 11Z"/><path d="M8.5 6l5 13.5M8.5 13v6.5"/></svg>';
function campControlsMarkup(withSort){
 const sp=campSpeciesChoices();
 return `<div class="filters campFilters">
  <span class="fpill"><i class="fi" aria-hidden="true">${CAMP_ICON_FISH}</i><select id="campSpecies" aria-label="${t("allSpecies")}"><option value="">${t("allSpecies")}</option>${sp.map(s=>`<option value="${esc(s)}"${s===campState.sp?" selected":""}>${esc(speciesLabel(s))}</option>`).join("")}</select></span>
  <span class="fpill"><i class="fi" aria-hidden="true">${CAMP_ICON_PIN}</i><select id="campKm" aria-label="${t("campLakesWithin").replace("{n}",campState.km)}">${PARK_KM_CHOICES.map(k=>`<option value="${k}"${k===campState.km?" selected":""}>${t("campLakesWithin").replace("{n}",k)}</option>`).join("")}</select></span>
 </div>
 ${withSort?`<div class="filters wideline campFilters"><label class="inlinefield sortField"><span>${t("sortResults")}</span><select id="campSort"><option value="near"${campState.sort==="near"?" selected":""}>${t("closest")}</option><option value="lakes"${campState.sort==="lakes"?" selected":""}>${t("campSortLakes")}</option></select></label></div>`:""}`;
}
function wireCampControls(){
 const sp=$("campSpecies"),km=$("campKm"),so=$("campSort");
 if(sp)sp.onchange=()=>{campState.sp=sp.value;renderCamping()};
 if(km)km.onchange=()=>{campState.km=Number(km.value)||PARK_KM_DEFAULT;renderCamping()};
 if(so)so.onchange=()=>{
  campState.sort=so.value;
  if(campState.sort==="near"&&!campCentre())return locate(renderCamping);
  renderCamping();
 };
}
function campFootnote(){
 const rc=recentlyStocked();
 const osm=parks.some(p=>p.src==="osm");
 return `<p class="microcopy campNote">${t("campNote").replace("{built}",esc(stockingBuilt||"—")).replace("{year}",rc.cutoff)}</p>
 <p class="microcopy campNote">${t("campSample").replace("{n}",parks.length)}${osm?" "+t("campOsm"):""}</p>`;
}
function destroyParkMap(){
 if(parkMap){try{parkMap.remove()}catch(e){}parkMap=null}
 parkBase=null;parkBounds=null;
}

/* Where Camping measures from. The SAME point the lake search uses: a town
   that was searched for (on either half of Explore) or, failing that, the
   person. Search for Pembroke under Lakes, switch to Camping, and the parks
   are the ones around Pembroke -- and the other way round. */
function campCentre(){return searchCentre()}
/* Keep the lake half's search box in step, so switching back shows lakes
   around the same town rather than around wherever it was left. */
function campSetTown(town){
 townOrigin=town||null;
 const box=$("search");if(box)box.value=town?town.name:"";
 commitFilters();
 if(town)searched=true;
 try{saveLastSearch()}catch(e){}
}
function campSearch(){
 const box=$("campFind"),q=(box?box.value:"").trim();
 if(!q){campState.q="";campSetTown(null);return renderCamping()}
 const nq=normName(q);
 /* A park's own name wins: "Sharbot Lake" is a park before it is a town. */
 if(nq&&parks.some(p=>normName(parkFullName(p)+" "+(p.area||"")+" "+(p.town||"")).includes(nq))){campState.q=q;return renderCamping()}
 const town=placeByName(q);
 if(town){campState.q="";campState.sort="near";campSetTown(town);return renderCamping()}
 toast(t("campNoMatch").replace("{q}",q));
}

function renderCamping(){
 const el=$("campingView");if(!el)return;
 if(campState.open){
  const p=parks.find(x=>x.id===campState.open);
  if(p&&lakes.length)return renderPark(p);
  if(!p)campState.open=null;
 }
 destroyParkMap();
 if(!lakes.length){el.innerHTML=`<div class="record empty">${t("loadingData")}</div>`;return}
 if(!parksLoaded||!parks.length){el.innerHTML=`<div class="record empty">${t("campNoData")}</div>`;return}
 const rc=recentlyStocked(),km=campState.km,sp=campState.sp,centre=campCentre();
 const list=parks.map(p=>parkSummary(p,km,sp,centre));
 /* "Closest" needs somewhere to measure from. Without a town or a location
    it falls back to most lakes first, the same way the lake list falls back
    to the alphabet. */
 const byNear=campState.sort==="near"&&centre;
 list.sort(byNear
  ?(a,b)=>a.away-b.away
  :(a,b)=>b.n-a.n||(centre?a.away-b.away:0)||a.p.name.localeCompare(b.p.name));
 /* With a fish chosen, a park that has none of it nearby is noise: near
    Pembroke the first three cards all said "No Brown Trout". They leave the
    list, and one line below says how many left and why. */
 const hiddenNoFish=sp?list.filter(x=>x.n===0).length:0;
 const shownList=sp?list.filter(x=>x.n>0):list;
 const boxText=campState.q||(townOrigin?townOrigin.name:"");
 /* The same panel as the lake search: heading, a white box to type in, a
    lime Search button, a lime My Location button and the one-line hint. */
 el.innerHTML=`<section class="hero campHero"><h2>${t("campTitle")}</h2>
  <div class="searchrow"><input type="search" id="campFind" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="${t("campFind")}" aria-label="${t("campFind")}" value="${esc(boxText)}"><button type="button" id="campSearchBtn">${t("search")}</button></div>
  <div class="searchAlt"><button type="button" id="campLocate">${t("myLocation")}</button></div>
  <p class="searchHint"><i class="fi" aria-hidden="true">${CAMP_ICON_TENT}</i><span>${t("campSub")}</span></p>
 </section>
 ${campControlsMarkup(true)}
 <div class="sectiontitle"><h3>${townOrigin?esc(t("campNearTown").replace("{town}",townOrigin.name)):t("campParksTitle")}</h3><span id="campCount"></span></div>
 <div class="results campList">${shownList.map(x=>parkCardHtml(x,km,sp,rc.cutoff,centre)).join("")}${sp&&!shownList.length?`<div class="record empty">${esc(t("campNoParkFish").replace("{species}",speciesLabel(sp)).replace("{km}",km).replace("{year}",rc.cutoff))}</div>`:""}<div class="record empty" id="campNoName" hidden>${t("campNoParkName")}</div></div>
 ${hiddenNoFish&&shownList.length?`<p class="microcopy campNote" id="campHiddenNote">${esc(t(hiddenNoFish===1?"campHiddenFishOne":"campHiddenFish").replace("{n}",num(hiddenNoFish)).replace("{species}",speciesLabel(sp)).replace("{km}",km).replace("{year}",rc.cutoff))}</p>`:""}
 ${campFootnote()}`;
 wireCampControls();
 /* My Location: drop any town, find me, show the nearest parks first. */
 const cl=$("campLocate");if(cl)cl.onclick=()=>{
  campState.q="";campSetTown(null);
  const go=()=>{if(userLoc)campState.sort="near";renderCamping()};
  if(userLoc)go();else locate(go);
 };
 el.querySelectorAll("[data-park]").forEach(c=>c.onclick=e=>{if(e.target.closest("[data-favpark]"))return;openPark(c.dataset.park)});
 /* Typing narrows the list by park name as you go, by hiding cards rather
    than redrawing, so the keyboard stays up. Search (or Return) is what
    looks the text up as a town. */
 const find=$("campFind");
 const applyFind=()=>{
  const q=normName(campState.q);let n=0;
  el.querySelectorAll("[data-park]").forEach(c=>{
   const hit=!q||normName(c.querySelector("h4").textContent+" "+((c.querySelector(".parkArea")||{}).textContent||"")).includes(q);
   c.hidden=!hit;if(hit)n++;
  });
  const cc=$("campCount");if(cc)cc.textContent=num(n)+" "+t(n===1?"campParkOne":"campParkMany");
  const none=$("campNoName");if(none)none.hidden=n>0||!el.querySelector("[data-park]");
 };
 if(find){
  find.oninput=()=>{
   /* Text that is just the current town's name is a centre, not a filter. */
   campState.q=(townOrigin&&normName(find.value)===normName(townOrigin.name))?"":find.value;
   applyFind();
  };
  find.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();find.blur();campSearch()}};
 }
 const sb=$("campSearchBtn");if(sb)sb.onclick=campSearch;
 applyFind();
}

function openPark(id){
 campState.open=id;
 renderCamping();
 window.scrollTo({top:0,behavior:"auto"});
}
function closePark(){
 campState.open=null;
 renderCamping();
 window.scrollTo({top:0,behavior:"auto"});
}
/* From a lake sheet's parks card. Closes the sheet and lands on that park. */
function openParkFromLake(id){
 if(!parks.some(p=>p.id===id))return;
 $("sheet").classList.add("hidden");
 exploreMode="camping";campState.open=id;
 setView("explore");
}
function setExploreMode(m){
 exploreMode=m==="camping"?"camping":"lakes";
 if(exploreMode==="lakes")campState.open=null;
 setView("explore");
}

function renderPark(p){
 const el=$("campingView");if(!el)return;
 destroyParkMap();
 const rc=recentlyStocked(),km=campState.km,sp=campState.sp;
 const near=lakesNearPark(p,km,sp);
 const centre=campCentre();
 const away=centre?`${kmLabel(distance(centre[0],centre[1],p.lat,p.lon))} ${bearingLabel(centre[0],centre[1],p.lat,p.lon)}`:"";
 const rowsHtml=near.map((x,i)=>{
  const l=x.l;
  const head=x.spp.length?esc(x.spp.slice(0,3).map(speciesLabel).join(" • "))+(x.spp.length>3?` <span class="more">+${x.spp.length-3}</span>`:""):"";
  const latest=l.records.filter(r=>Number(r.Stocking_Year)===l.latestYear).reduce((n,r)=>n+(Number(r.Number_of_Fish_Stocked)||0),0);
  return `<article class="record parkLake" data-plake="${i}"><div class="topline"><div><h4>${esc(l.name)}</h4><div class="species">${head}</div></div><div class="cardactions"><span class="pill">${esc(l.latestYear||"—")}</span>${CAMP_CHEVRON}</div></div><div class="meta"><span class="dist">${kmLabel(x.km)} ${bearingLabel(p.lat,p.lon,l.lat,l.lon)} ${t("campFromPark")}</span>${latest?`<span>${num(latest)} ${t("campStocked")}</span>`:""}</div></article>`;
 }).join("");
 el.innerHTML=`<button type="button" class="campBack" id="campBack">‹ ${t("campAllParks")}</button>
 <div class="detailhead parkHead"><div><h2>${esc(parkFullName(p))}</h2>${parkAreaLine(p)?`<div class="species">${esc(parkAreaLine(p))}</div>`:""}</div>${parkStar(p.id,true)}</div>
 <div class="detailgrid"><div><small>${t("campStockedWithin").replace("{km}",km)}</small><b>${num(near.length)}</b></div>${away?`<div><small>${townOrigin?esc(t("campFromTown").replace("{town}",townOrigin.name)):t("campFromYou")}</small><b>${esc(away)}</b></div>`:""}<div><small>${t("campYears")}</small><b>${rc.cutoff}–${rc.cutoff+PARK_RECENT_YEARS-1}</b></div>${parkFeesCurrent()?`<div><small>${t("campFeeLabel")}</small><b>${parkFeeCell()}</b></div>`:""}</div>
 ${mapAvailable?`<div class="parkMapBlock"><div class="detailMapHead"><div class="baseSwitch parkBaseSwitch" role="group" aria-label="Basemap"><button type="button" data-pbase="map">${t("baseMap")}</button><button type="button" data-pbase="topo">${t("baseTopo")}</button></div></div><div class="parkMapWrap"><div id="parkMap" role="img" aria-label="${esc(parkFullName(p))}"></div><button type="button" class="mapExpand parkMapExpand" aria-label="${t("expandMap")}">${EXPAND_ICON}</button></div></div>`:""}
 <div class="actionstack parkActions">
  <a class="secondaryAction" target="_blank" rel="noopener" href="${esc(p.url||PARKS_HOME)}">${t(p.url?"campBook":"campBookHome")}</a>
  <a class="directions" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${p.approx?encodeURIComponent(parkFullName(p)+", Saskatchewan"):p.lat+","+p.lon}">${t("campDirections")}</a>
 </div>
 ${parkFeeNote()}
 ${campControlsMarkup(false)}
 <div class="sectiontitle"><h3>${t("campAround")}</h3><span>${num(near.length)}</span></div>
 <div class="results campList">${rowsHtml||`<div class="record empty">${esc(campCountLine(0,km,sp,rc.cutoff))}</div>`}</div>
 ${campFootnote()}`;
 wireCampControls();
 $("campBack").onclick=closePark;
 const openLake=l=>{if(mapAvailable&&map){try{map.setView([l.lat,l.lon],11)}catch(e){}}detail(l)};
 el.querySelectorAll("[data-plake]").forEach(c=>c.onclick=()=>openLake(near[+c.dataset.plake].l));
 if(mapAvailable&&$("parkMap")){
  try{
   parkMap=L.map("parkMap",{scrollWheelZoom:false});
   /* The view has to be set before anything is drawn: a circle cannot
      report its bounds on a map that has no view yet. */
   const bounds=L.latLng(p.lat,p.lon).toBounds(km*2000);
   parkMap.fitBounds(bounds,{padding:[8,8]});
   parkBounds=bounds;
   applyParkBase();
   L.circle([p.lat,p.lon],{radius:km*1000,color:"#13263C",weight:1.5,dashArray:"5 6",fillOpacity:.04,interactive:false}).addTo(parkMap);
   near.forEach(x=>{
    L.circleMarker([x.l.lat,x.l.lon],{radius:7,color:"#13263C",weight:2,fillColor:"#C4941F",fillOpacity:.92}).addTo(parkMap)
     .bindPopup(`<b>${esc(x.l.name)}</b><br>${esc(x.spp.slice(0,4).map(speciesLabel).join(", "))}`)
     .on("click",()=>openLake(x.l));
   });
   L.circleMarker([p.lat,p.lon],{radius:10,color:"#fff",weight:3,fillColor:"#20421A",fillOpacity:1}).addTo(parkMap).bindPopup(`<b>${esc(parkFullName(p))}</b>`);
   setTimeout(()=>{try{if(parkMap){parkMap.invalidateSize();parkMap.fitBounds(bounds,{padding:[8,8]})}}catch(e){}},120);
  }catch(e){destroyParkMap()}
 }
}

/* ---- Camping on a lake sheet -------------------------------------------
   One section, "Camping near this lake", in two parts: provincial parks
   (each with a See park button into the Camping view) and then the nearby
   campgrounds and lodging from the OpenStreetMap index. These used to be two
   separate cards with two styles, and the second was English only. */
const STAY_KIND_FR={"Campground":"Terrain de camping","Hotel":"H\u00f4tel","Motel":"Motel","Guest house / B&B":"Maison d\u2019h\u00f4tes / g\u00eete",
 "RV / trailer park":"Parc de VR / roulottes","Cabins / cottages":"Chalets","Hostel":"Auberge de jeunesse","Backcountry hut":"Refuge d\u2019arri\u00e8re-pays","Hut":"Refuge"};
function stayKindLabel(k){return appLang==="fr"&&STAY_KIND_FR[k]?STAY_KIND_FR[k]:k}
function lakeCampHead(title,km){
 return `<h4 class="campSubhead"><span>${title}</span><small>${t("withinKm").replace("{n}",km)}</small></h4>`;
}
/* Provincial parks close enough to camp at. Says nothing at all when none
   are in range: "no parks nearby" would be a claim the list cannot support. */
function parksCard(l){
 if(!parksLoaded||!parks.length)return "";
 const within=parks.map(p=>({p,km:distance(l.lat,l.lon,p.lat,p.lon)}))
  .filter(x=>x.km<=PARK_LAKE_KM).sort((a,b)=>a.km-b.km).slice(0,5);
 if(!within.length)return "";
 return `<div class="parksCard">${lakeCampHead(t("campParksTitle"),PARK_LAKE_KM)}${within.map(x=>
  `<div class="accessrow"><div><b>${esc(parkFullName(x.p))}</b><span>${kmLabel(x.km)} ${bearingLabel(l.lat,l.lon,x.p.lat,x.p.lon)}${x.p.area?" • "+esc(parkAreaLine(x.p)):""}</span></div><button type="button" class="parkOpen" data-openpark="${esc(x.p.id)}">${t("parkSee")}</button></div>`).join("")}
 <p class="microcopy">${t("parksNearNote")}</p></div>`;
}
function staysSection(l){
 if(!nearbyLoaded)return "";
 const within=nearbyStays
  .filter(s=>Math.abs(s.lat-l.lat)<0.15&&Math.abs(s.lon-l.lon)<0.22)
  .map(s=>({...s,km:distance(l.lat,l.lon,s.lat,s.lon)}))
  .filter(s=>s.km<=NEARBY_KM).sort((a,b)=>a.km-b.km).slice(0,8);
 const rows=within.length
  ?within.map(s=>`<div class="accessrow"><div><b>${stayIcon(s.kind)} ${esc(s.name)}</b><span>${esc(stayKindLabel(s.kind))} • ${s.km.toFixed(1)} km ${bearingLabel(l.lat,l.lon,s.lat,s.lon)}</span></div><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lon}">${t("lakeCampDirections")}</a></div>`).join("")
  :`<p class="setNote">${t("lakeCampNone").replace("{n}",NEARBY_KM)}</p>`;
 return `<div class="staysSection">${lakeCampHead(t("lakeCampStays"),NEARBY_KM)}${rows}
 <p class="microcopy osmNote">${t("lakeCampOsm")}</p></div>`;
}
function lakeCampingCard(l){
 const a=parksCard(l),b=staysSection(l);
 if(!a&&!b)return "";
 return `<div class="infoCard lakeCamping"><h3>${t("campNearLakeBtn")}</h3>${a}${b}</div>`;
}

const NEARBY_KM=25;
let gazetteer=[],nearbyStays=[],nearbyLoaded=false;
/* Fishing access points, bundled by tools/build-access.py.

   This was a live ArcGIS call until v3o, which meant it answered only with a
   signal — and "where do I launch?" is asked standing at a lake. Now it is a
   file, so it works in airplane mode like the rest of the app. Optional: if
   the build tool has not been run, the card says the data has not been built
   rather than implying the lake has no access. */
let accessPoints=[],accessLoaded=false;

async function loadTripData(){
 try{
  const r=await fetch("saskatchewan-places.json");
  if(r.ok){const j=await r.json();gazetteer=j.places||[]}
 }catch(e){ /* not built; the sheet just has no "where is this" line */ }
 /* SASKATCHEWAN (sk-v1g): both files come from OpenStreetMap, built by
    tools/build-sk-nearby.py. The province's fisheries service has no
    boat-launch layer, so launches are whatever volunteers have mapped: 107
    for the whole province. That is why both cards show only when they have
    something to list -- with coverage this thin, "nothing within 15 km" on
    nine sheets in ten would read as "nowhere to launch", which is false. */
 try{
  const r=await fetch("saskatchewan-nearby.json");
  if(r.ok){const j=await r.json();nearbyStays=j.stays||[];nearbyLoaded=true}
 }catch(e){}
 try{
  const r=await fetch("saskatchewan-access.json");
  if(r.ok){const j=await r.json();accessPoints=j.access||[];accessLoaded=true}
 }catch(e){}
 try{
  const r=await fetch("saskatchewan-parks.json");
  if(r.ok){const j=await r.json();parks=j.parks||[];parksBuilt=j.built||"";parksLoaded=true}
 }catch(e){ /* not built; the Camping view says so and lake sheets carry no parks card */ }
 if(currentView==="explore"&&exploreMode==="camping")renderCamping();
 if(currentView==="favorites")renderFavParks();
 if(currentView==="trips")renderTrips();
}

/* ---------------------------------------------------------------------------
   Species plates.

   Anglers want to see the fish. Everything below is decorative: it makes the
   app feel like a fishing app rather than a database, and it is deliberately
   NOT an identification reference. Ontario has pairs that are genuinely hard
   to tell apart and whose limits differ — lake trout and splake above all —
   and a pretty watercolour with no distinguishing marks called out is how
   somebody ends up keeping a fish they should have released. So each plate is
   captioned as an illustration, and the official rule link does the real work.

   The plate is only shown where the angler has named ONE species: a tapped
   species chip, or a Find Fish search for a particular fish. The app never
   picks a "headline" fish for a lake, because it has no honest basis to.

   Optional, like the gazetteer and the lodging data. If species-art has not
   been built the cards render exactly as before.
--------------------------------------------------------------------------- */
let speciesArt={},speciesArtCredit="";

async function loadSpeciesArt(){
 try{
  const r=await fetch("species-art/manifest.json");
  if(!r.ok)return;
  const j=await r.json();
  speciesArt=j.species||{};
  speciesArtCredit=j.credit||"";
 }catch(e){ /* not built; no plates, everything else unchanged */ }
}

/* A species with no plate of THAT species gets no plate. Never a stand-in —
   the same rule the fish-survey wording and the lodging card follow. */
function plateFor(species,cls){
 const a=speciesArt[species];
 if(!a)return "";
 return `<figure class="${cls}">
  <img src="species-art/${encodeURIComponent(a.f)}" alt="" width="1200" height="420" loading="lazy" decoding="async">
  <figcaption class="plateCap"><i>${esc(a.sci||"")}</i><span>${t("plateNote")}</span></figcaption>
 </figure>`;
}

/* "About 12 km N of Apsley." Nearest wins, but a town people have heard of
   beats a hamlet slightly further away, so distance is discounted by
   population. Nothing within 120 km (far north): say nothing. */
function whereLine(l){
 /* Saskatchewan's inventory carries its own short location note for most
    named waters ("N. of Suggi Lake", "Flows E. into Beaver River"). With 266
    waters called Unnamed Lake, it is often the only thing that tells two
    apart, so it leads. */
 const narr=l.narr?`<p class="whereLine">${esc(l.narr)}</p>`:"";
 return narr+whereTown(l);
}
function whereTown(l){
 if(!gazetteer.length||!Number.isFinite(l.lat))return "";
 /* sk-v1f: the list now includes 800-odd localities, many of them a name on
    a map and little else. "5.6 km NE of Oxarat" helps nobody, so a water is
    described from a city, town, village or hamlet whenever one is within
    range, and from a locality only where nothing else is (the far north). */
 let best=null,bestScore=Infinity,minor=null,minorKm=Infinity;
 for(const p of gazetteer){
  if(Math.abs(p.lat-l.lat)>1.2||Math.abs(p.lon-l.lon)>1.7)continue; // cheap prefilter
  const km=distance(l.lat,l.lon,p.lat,p.lon);
  if(km>120)continue;
  if((p.pop||0)<50){if(km<minorKm){minorKm=km;minor={p,km}}continue}
  const score=km/Math.log10(Math.max(p.pop||0,10));
  if(score<bestScore){bestScore=score;best={p,km}}
 }
 if(!best)best=minor;
 if(!best)return "";
 const n=best.km<10?best.km.toFixed(1):Math.round(best.km);
 const dir=bearingLabel(best.p.lat,best.p.lon,l.lat,l.lon);
 return `<p class="whereLine">About ${n} km ${dir} of ${esc(best.p.name)}.</p>`;
}

function stayIcon(kind){
 return /camp|rv|trailer|caravan|hut/i.test(kind||"")?"🏕️":"🛏️";
}

/* Nearest fishing access, from the bundled LIO index.

   Built by tools/build-access.py. Everything here is offline: the whole point
   is that "where do I put the boat in" gets asked at the lake, where there is
   no signal. That is why the live version was removed in v3o rather than
   repaired.

   The flags distinguish three states, not two. "No parking" and "nobody
   recorded whether there is parking" are different answers, and only the first
   is worth printing — an omitted flag says nothing rather than guessing. */
const ACCESS_KM=15;
function accessFacts(a){
 const bits=[];
 if(a.park===true)bits.push(t("accParking"));
 if(a.acc===true)bits.push(t("accAccessible"));
 if(a.fee===true)bits.push(t("accFee"));
 else if(a.fee===false)bits.push(t("accNoFee"));
 if(a.mat)bits.push(esc(a.mat));
 return bits;
}
function accessCard(l){
 if(!accessLoaded)return "";
 const within=accessPoints
  .filter(a=>Math.abs(a.lat-l.lat)<0.2&&Math.abs(a.lon-l.lon)<0.3)   // cheap prefilter
  .map(a=>({...a,km:distance(l.lat,l.lon,a.lat,a.lon)}))
  .filter(a=>a.km<=ACCESS_KM)
  .sort((a,b)=>a.km-b.km)
  .slice(0,6);
 if(!within.length)return "";   // sk-v1g: see loadTripData
 const rows=within.length
  ?within.map(a=>{
    const facts=accessFacts(a);
    const ver=a.ver?` • ${t("accVerified").replace("{year}",a.ver)}`:"";
    /* Two-thirds of Ontario's sites are unnamed, and build-access.py falls
       back to a generic label for those. Printing "Fishing access" as a
       heading above a line reading "Boat Launch" says nothing twice, so an
       unnamed site leads with what it actually is. */
    const named=a.n&&a.n!==t("accPoint");
    return `<div class="accessrow"><div><b>🚤 ${esc(named?a.n:(a.t||t("accPoint")))}</b><span>${
      esc(named?(a.t||t("accPoint")):t("accUnnamed"))} • ${a.km.toFixed(1)} km ${bearingLabel(l.lat,l.lon,a.lat,a.lon)}${
      facts.length?` • ${facts.join(" • ")}`:""}${ver}</span></div>`+
     `<a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${a.lat},${a.lon}">Directions</a></div>`;
   }).join("")
  :`<p class="setNote">${t("accessNoneNearby").replace("{km}",ACCESS_KM)}</p>`;
 return `<div class="infoCard"><h3>🚤 ${t("nearestAccess")}</h3>${rows}
  <p class="microcopy">${t("accessNote")}</p></div>`;
}

/* Camping & lodging near the lake, from the bundled OSM index. OSM coverage
   in cottage country is genuinely patchy, so — exactly like the fish-survey
   wording — an empty list must say "no data", never "nothing nearby". */
function nearbyStaysCard(l){
 if(!nearbyLoaded)return "";
 const within=nearbyStays
  .filter(s=>Math.abs(s.lat-l.lat)<0.25&&Math.abs(s.lon-l.lon)<0.5) // cheap prefilter, sized for 25 km at 60 N
  .map(s=>({...s,km:distance(l.lat,l.lon,s.lat,s.lon)}))
  .filter(s=>s.km<=NEARBY_KM)
  .sort((a,b)=>a.km-b.km)
  .slice(0,8);
 if(!within.length)return "";   // sk-v1g: see loadTripData
 const rows=within.length
  ?within.map(s=>`<div class="accessrow"><div><b>${stayIcon(s.kind)} ${esc(s.name)}</b><span>${esc(s.kind)} • ${s.km.toFixed(1)} km ${bearingLabel(l.lat,l.lon,s.lat,s.lon)}</span></div><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lon}">Directions</a></div>`).join("")
  :`<p class="setNote">Nothing within ${NEARBY_KM} km appears in the bundled index. That means no data for this area, not that there is nowhere to stay.</p>`;
 return `<div class="infoCard"><h3>🏕️ Camping &amp; lodging within ${NEARBY_KM} km</h3>${rows}
 <p class="microcopy osmNote">Locations © OpenStreetMap contributors (ODbL). Community-maintained and incomplete — confirm they are open and taking bookings before you drive.</p></div>`;
}


/* ---------------------------------------------------------------------------
   Province-wide lake lookup.

   The bundled index (manitoba-waterbodies.json) is the offline path, but it has
   to be generated with tools/build-waterbodies.py and committed. Until that
   happens — and for anything the index misses — this asks Ontario directly.

   It runs only when a typed search finds little or nothing locally, so the
   normal case still costs no network at all. Failure is silent: offline is the
   expected state for this app, not an error.
--------------------------------------------------------------------------- */
const liveTried=new Set();
let liveBusy=false;


/* "42 km NE" says more than "42 km" when two lakes share a name. */
function bearingLabel(fromLat,fromLon,toLat,toLon){
 const rad=x=>x*Math.PI/180;
 const dLon=rad(toLon-fromLon);
 const y=Math.sin(dLon)*Math.cos(rad(toLat));
 const x=Math.cos(rad(fromLat))*Math.sin(rad(toLat))-Math.sin(rad(fromLat))*Math.cos(rad(toLat))*Math.cos(dLon);
 const deg=(Math.atan2(y,x)*180/Math.PI+360)%360;
 return ["N","NE","E","SE","S","SW","W","NW"][Math.round(deg/45)%8];
}


function distanceLabel(l){
 const c=searchCentre();
 if(!c)return "";
 const km=distance(c[0],c[1],l.lat,l.lon);
 const n=km<10?km.toFixed(1):Math.round(km);
 return `${n} km ${bearingLabel(c[0],c[1],l.lat,l.lon)}`;
}

function ringCentre(geom){
 const rings=(geom&&geom.rings)||[];
 if(!rings.length)return null;
 const ring=rings.reduce((a,b)=>b.length>a.length?b:a,rings[0]);
 if(ring.length<3){
  const n=ring.length||1;
  return [ring.reduce((t,p)=>t+p[1],0)/n, ring.reduce((t,p)=>t+p[0],0)/n];
 }
 let a=0,cx=0,cy=0;
 for(let i=0;i<ring.length-1;i++){
  const x0=ring[i][0],y0=ring[i][1],x1=ring[i+1][0],y1=ring[i+1][1];
  const cr=x0*y1-x1*y0; a+=cr; cx+=(x0+x1)*cr; cy+=(y0+y1)*cr;
 }
 if(Math.abs(a)<1e-12){
  const n=ring.length;
  return [ring.reduce((t,p)=>t+p[1],0)/n, ring.reduce((t,p)=>t+p[0],0)/n];
 }
 a*=0.5;
 return [cy/(6*a), cx/(6*a)];
}

function escSql(v){return String(v).replace(/'/g,"''")}


/* ---------------------------------------------------------------------------
   Species-aware Explore search.

   The Explore box used to hand the query to Ontario as a NAME lookup only, so
   typing "walleye" asked for lakes *called* Walleye — there are none — and
   fell back to whatever stocked walleye lakes happened to be loaded. Moira,
   which holds walleye but has never been stocked, could not appear.

   If the query names a species the app knows, it now also runs the same
   area-and-species query Find Fish uses.
--------------------------------------------------------------------------- */
function knownSpeciesName(q){
 const t=String(q||"").trim().toLowerCase();
 if(t.length<3)return null;
 const all=new Set(SPORT_SPECIES);
 rows.forEach(r=>{if(r.Species)all.add(r.Species)});
 lakes.forEach(l=>anglerSpecies(l.present).forEach(x=>all.add(x)));
 for(const sp of all)if(sp.toLowerCase()===t)return sp;              // "walleye"
 for(const sp of all)if(sp.toLowerCase().startsWith(t)&&t.length>=4)return sp;  // "walle"
 // "brook trout" typed against "Brook Trout" with odd spacing
 const norm=x=>x.toLowerCase().replace(/\s+/g," ").trim();
 for(const sp of all)if(norm(sp)===norm(t))return sp;
 return null;
}

/* The radius the Explore box should search when the query is a species.
   Uses whatever distance is set; falls back to 100 km. */
function explorerRadius(){
 return Number($("radius") && $("radius").value)||100;
}

async function speciesLookupFor(q){
 const sp=knownSpeciesName(q);
 const c=searchCentre();
 if(!sp||!c)return 0;
 const status=$("count"),previous=status?status.textContent:"";
 if(status)status.textContent=t("searchingFor").replace("{sp}",speciesLabel(sp));
 try{
  const n=await araNearby(c[0],c[1],explorerRadius(),sp);
  if(n){buildFilters(true);apply()}
  else if(status)status.textContent=previous;
  return n;
 }catch(e){
  if(status)status.textContent=previous;
  return 0;
 }
}


/* ---------------------------------------------------------------------------
   Explore filters are staged, not live.

   Every filter change used to run a search immediately, and a species query
   can reach out to Ontario's servers. Changing species and then distance fired
   two searches and two requests, neither of which the person had asked for —
   wasted data on a phone that is often on a weak signal at a lake.

   Nothing runs now until Search is pressed (or Enter). The button shows when
   there are unapplied changes so it never looks like the app is ignoring you.
--------------------------------------------------------------------------- */
let filtersDirty=false;

/* The staged group — search text, species, year, Explore's own radius —
   only takes effect when Search is pressed or Clear is used. apply() used to
   read these controls' live DOM values directly, which meant switching tabs
   (setView calls apply() unconditionally) silently applied whatever was
   sitting unsubmitted in the box: the Search button still showed "pending",
   nothing had been confirmed, and the list changed anyway. committed is the
   snapshot apply() actually filters against; only commitFilters() advances
   it, and only from a real submission — a Search press, Clear, or an
   intentionally-immediate control like Near Me's own radius picker. */
/* Explore holds its results back until asked.

   Loading the app used to paint 250 result cards and drop 400 markers on the
   map before anyone had searched for anything — the slowest thing at startup,
   and 10,900 lakes in no particular order answer no question. The data still
   loads in the background exactly as before; only the rendering waits. */
let searched=false;

/* A search can be centred on a town instead of on the person. The bundled
   gazetteer has Saskatchewan places with coordinates, so "Nipawin"
   is answerable entirely offline: the query becomes the centre, the radius
   applies from there, and distances are measured from there. Exact-name match
   only — "Rice" must keep finding Rice Lake, not the hamlet of Rice Point. */
let townOrigin=null;
function placeByName(q){
 const norm=x=>x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ").trim();
 const n=norm(q);if(!n)return null;
 let best=null;
 for(const p of gazetteer){
  /* sk-v1f: "w" marks a locality that shares its exact name with a water
     (Pike Lake, Jan Lake). The name must keep finding the water. */
  if(p.w)continue;
  if(norm(p.name)===n&&(!best||(p.pop||0)>(best.pop||0)))best=p;
 }
 return best;
}
/* The point a search measures from: a named town if one was typed, otherwise
   the person. */
function searchCentre(){return townOrigin?[townOrigin.lat,townOrigin.lon]:userLoc}

/* Explore opens at 50 km rather than the whole province. 10,900 lakes in no
   particular order are not a useful answer, and an angler asking about
   walleye almost always means near here. "Any distance" is still one tap
   away, and the filter is ignored entirely when there is no position, so a
   refused location degrades to a province-wide search rather than to nothing. */
/* "Any distance" — a search should not silently exclude the province by
   default. The distance filter is one tap away when it is wanted; a default
   that hides most of Ontario is not something the person asked for. */
const DEFAULT_RADIUS="";

/* Closest, not "best guess". The old default ranked by a blend that put
   recently stocked lakes first, which is a preference rather than an answer —
   and it was the mechanism behind the v2t bug that buried every unstocked
   lake. Closest is what someone standing at a boat ramp means. Without a
   position to measure from there is nothing to be closest to, so the sort
   falls through to the alphabet, which apply() already does. */
const DEFAULT_SORT="closest";

/* Reopening the last search.

   Explore holds its results back until asked (v2m) — but a search you made
   yourself is something you asked for, so replaying it on launch does not
   break that rule the way a canned default would. Everything needed is
   stored, including the town's coordinates rather than just its name, so the
   restore does not have to wait for the gazetteer to load.

   Deliberately does NOT ask for location on startup. A permission prompt is a
   bad way to greet someone opening an app, and apply() ignores the distance
   filter without a position, so the worst case is a wider search than the one
   that was saved rather than a wrong one. */
const LAST_SEARCH_KEY="sksl-lastsearch";
const RESTORE_KEY="sksl-restore-search";
function restoreSearchEnabled(){return localStorage.getItem(RESTORE_KEY)!=="0"}
function setRestoreSearch(on){localStorage.setItem(RESTORE_KEY,on?"1":"0");if(!on)forgetLastSearch()}
function forgetLastSearch(){localStorage.removeItem(LAST_SEARCH_KEY)}

function saveLastSearch(){
 if(!restoreSearchEnabled())return;
 try{
  localStorage.setItem(LAST_SEARCH_KEY,JSON.stringify({
   q:$("search")?$("search").value:"",
   sp:$("species")?$("species").value:"",
   yr:$("year")?$("year").value:"",
   radius:$("radius")?$("radius").value:DEFAULT_RADIUS,
   sort:$("sort")?$("sort").value:"",
   town:townOrigin?{name:townOrigin.name,lat:townOrigin.lat,lon:townOrigin.lon}:null,
   at:Date.now()
  }));
 }catch(e){ /* storage full or blocked; the app just opens fresh */ }
}

let lastSearchRestored=false;
function restoreLastSearch(){
 if(lastSearchRestored||!restoreSearchEnabled())return false;
 let v;
 try{ v=JSON.parse(localStorage.getItem(LAST_SEARCH_KEY)||"null"); }catch(e){ return false }
 if(!v)return false;
 lastSearchRestored=true;
 const set=(id,val)=>{const el=$(id);if(el&&val!=null)el.value=val};
 set("search",v.q||"");set("species",v.sp||"");set("year",v.yr||"");
 set("radius",v.radius==null?DEFAULT_RADIUS:v.radius);set("sort",v.sort||"");
 townOrigin=v.town&&Number.isFinite(v.town.lat)?v.town:null;
 searched=true;
 clearFiltersDirty();
 commitFilters();
 apply();
 return true;
}

let committed={q:"",sp:"",yr:"",radius:0,sort:""};
function commitFilters(){
 committed.q=$("search")?$("search").value:"";
 committed.sp=$("species")?$("species").value:"";
 committed.yr=$("year")?$("year").value:"";
 committed.radius=Number($("radius")?$("radius").value:0)||0;
 committed.sort=$("sort")?$("sort").value:"";
}

/* Is there anything for Clear to actually clear?

   Clear used to sit in the filter grid looking exactly like the three selects
   beside it — same white card, same size — while doing something entirely
   different, and it was live even on a fresh screen where it did nothing at
   all. A control that does nothing when tapped teaches people to ignore it,
   which is worse than not showing it.

   Note townOrigin and the search box count: "Within 100 km of Tweed" is a
   filter even though no <select> changed, and Clear resets both. */
function filtersAreSet(){
 const q=$("search"),sp=$("species"),yr=$("year"),rad=$("radius"),so=$("sort");
 return !!(
  (q&&q.value.trim()) ||
  (sp&&sp.value) ||
  (yr&&yr.value) ||
  (rad&&rad.value!==DEFAULT_RADIUS) ||
  (so&&so.value!==DEFAULT_SORT) ||
  townOrigin
 );
}

function syncClearButton(){
 const btn=$("clearFilters");
 if(!btn)return;
 /* v4p: armed by filters OR a finished search. The handler already resets
    searched and returns to the prompt — "start over" was fully built — but the
    arming test only looked at filter widgets. So pressing Search with nothing
    set showed every lake with the one control that goes back greyed out. */
 const on=filtersAreSet()||searched;
 btn.classList.toggle("armed",on);
 btn.disabled=!on;
 // Spelled out for screen readers, which cannot see the dimming.
 btn.setAttribute("aria-label", on ? t("clearFiltersOn") : t("clearFiltersOff"));
}

function markFiltersDirty(){
 filtersDirty=true;
 const btn=$("searchBtn"),hint=$("filterHint");
 if(btn)btn.classList.add("pending");
 if(hint)hint.hidden=false;
 syncClearButton();
}

function clearFiltersDirty(){
 filtersDirty=false;
 const btn=$("searchBtn"),hint=$("filterHint");
 if(btn)btn.classList.remove("pending");
 if(hint)hint.hidden=true;
 syncClearButton();
}

/* The one place a search actually happens. */
async function runSearch(){
 clearFiltersDirty();
 commitFilters();
 searched=true;

 const q=$("search").value.trim();
 const sp=$("species")?$("species").value:"";
 const speciesTyped=q.length>=3?knownSpeciesName(q):null;

 // A typed town name moves the centre of the search. Species names win the
 // tie — "Splake" the fish must never become a place — and only an exact
 // gazetteer match counts, so lake names keep working as lake names.
 townOrigin=(q&&!speciesTyped)?placeByName(q):null;

 const radius=$("radius")?$("radius").value:"";
 // A distance filter is meaningless without a position — but a town search
 // brings its own position, so it never needs to ask for one.
 if(radius&&!userLoc&&!townOrigin){locate(runSearch);return}
 apply();

 // One request per request, not two. A bare species name has no business
 // being sent as a lake-name lookup as well, and a town name is a centre,
 // not something to ask the province's lake index about.
 if(townOrigin){if(sp)await speciesLookupFor(sp)}
 else if(speciesTyped)await speciesLookupFor(q);
 else if(q.length>=3&&shown.length<5)await searchProvince(q);
 else if(sp)await speciesLookupFor(sp);

 apply();   // settle the count after any lookup, rather than leaving "Searching…"
 saveLastSearch();
}

async function searchProvince(q){
 // MANITOBA: disabled. ARA_API is Ontario's Aquatic Resource Area. This
 // tops up a thin search with live results, which on a Manitoba search
 // means injecting lakes from the wrong province.
 return false;
}

function mergeLiveResults(features){
 const byLid=new Map();
 lakes.forEach(l=>{const k=String(l.waterbodyId||"").trim();if(k)byLid.set(k,l)});
 const byName=new Set(lakes.map(l=>(l.name||"").toLowerCase()+"|"+l.lat.toFixed(2)));

 const grouped=new Map();
 features.forEach(f=>{
  const a=f.attributes||{},name=(a.OFFICIAL_WATERBODY_NAME||"").trim();
  if(!name)return;
  const pt=ringCentre(f.geometry);
  if(!pt)return;
  const lid=String(a.WATERBODY_LID||"").trim();
  const key=lid||name.toLowerCase()+"|"+pt[0].toFixed(2);
  const spp=(a.FISH_SPECIES_SUMMARY||"").split(",").map(x=>x.trim()).filter(Boolean);
  const area=a.SURFACE_AREA||0;
  const cur=grouped.get(key);
  if(!cur){
   grouped.set(key,{name,lid,lat:pt[0],lon:pt[1],sp:spp,area:area||null,
    max:a.MAXIMUM_DEPTH,mean:a.MEAN_DEPTH,clar:a.SECCHI_DEPTH,
    th:a.THERMAL_REGIME||null,fmz:a.FISHERIES_MANAGEMENT_ZONE_ID||null,_a:area||0});
  }else{
   // One lake is often several ARA segments. Union the species, keep the
   // deepest reading, and take the centre of the biggest piece — averaging two
   // arms of a lake can put the marker on dry land.
   spp.forEach(x=>{if(!cur.sp.includes(x))cur.sp.push(x)});
   if((a.MAXIMUM_DEPTH||0)>(cur.max||0))cur.max=a.MAXIMUM_DEPTH;
   if(area>cur._a){cur._a=area;cur.lat=pt[0];cur.lon=pt[1];cur.area=area}
  }
 });

 let added=0;
 grouped.forEach(w=>{
  w.sp.sort();
  const existing=w.lid?byLid.get(w.lid):null;
  if(existing){
   if(!existing.present||!existing.present.length)existing.present=w.sp;
   existing.depthMax=existing.depthMax||w.max;
   existing.depthMean=existing.depthMean||w.mean;
   existing.clarity=existing.clarity||w.clar;
   existing.areaHa=existing.areaHa||w.area;
   existing.thermal=existing.thermal||w.th;
   if(!existing.fmz&&w.fmz)existing.fmz=w.fmz;
   return;
  }
  if(byName.has(w.name.toLowerCase()+"|"+w.lat.toFixed(2)))return;
  lakes.push({
   key:"wb:"+(w.lid||w.name+w.lat),
   records:[],name:w.name,lat:w.lat,lon:w.lon,
   township:"",district:"",waterbodyId:w.lid,
   latestYear:0,species:[],present:w.sp,
   depthMax:w.max,depthMean:w.mean,clarity:w.clar,areaHa:w.area,thermal:w.th,
   fmz:w.fmz,observedSpecies:[],advisoryMatches:[],
   stocked:false
  });
  added++;
 });
 return added;
}


/* ---------------------------------------------------------------------------
   "Where can I catch a black crappie within 50 km?"

   Find Fish used to filter stocking records, so it could only answer "where
   has this species been stocked" — useless for crappie, muskie, bass, walleye
   and most of what people actually fish for, none of which are stocked in the
   majority of the lakes that hold them.

   This asks Ontario's survey data for the species directly, inside a box
   around you, then trims the box to a true radius.
--------------------------------------------------------------------------- */
const araAreaTried=new Set();

async function araNearby(lat,lon,km,species){
 // MANITOBA: disabled, same reason as searchProvince. Returns 0 because
 // the caller adds this to a count of newly found lakes.
 return 0;
}


function mergeWaterbodies(){
 if(!waterbodies.length)return;
 const byLid=new Map();
 lakes.forEach(l=>{const k=String(l.waterbodyId||"").trim();if(k)byLid.set(k,l)});

 const added=[];
 waterbodies.forEach(w=>{
  const lid=String(w.lid||"").trim();
  const existing=lid?byLid.get(lid):null;
  if(existing){
   existing.present=w.sp||[];
   existing.narr=w.narr||"";existing.specialReg=!!w.sr;
   existing.depthMax=w.max;existing.depthMean=w.mean;existing.clarity=w.clar;
   existing.areaHa=w.area;existing.thermal=w.th;
   if(!existing.fmz&&w.fmz)existing.fmz=w.fmz;
   return;
  }
  added.push({
   key:"wb:"+(lid||w.n+w.lat),
   records:[],            // never stocked, so no stocking history
   name:w.n,
   lat:w.lat,lon:w.lon,
   township:"",district:"",
   waterbodyId:lid,
   latestYear:0,
   species:[],            // "species" means stocked species throughout the app
   present:w.sp||[],
   narr:w.narr||"",specialReg:!!w.sr,
   depthMax:w.max,depthMean:w.mean,clarity:w.clar,areaHa:w.area,thermal:w.th,
   fmz:w.fmz||null,
   observedSpecies:[],advisoryMatches:[],
   stocked:false
  });
 });
 lakes.forEach(l=>{if(l.stocked===undefined)l.stocked=true});
 lakes=lakes.concat(added);
}

/* Manitoba's stocking rows each carry their own coordinates, and some are
   wrong at the source: a latitude of -99.8, a longitude copied from another
   lake. The lake used to be pinned wherever its first row said, which put
   about thirty lakes hundreds of kilometres away. Now the pin is the
   coordinate most of that lake's rows agree on, inside Manitoba; a tie goes
   to whichever is nearer the province's own waterbody record. */
function inSaskatchewan(lat,lon){return lat>=48.9&&lat<=60.1&&lon>=-110.25&&lon<=-101.2}   /* SASKATCHEWAN: the province's box, with a small margin */
function lakePin(l){
 const tally=new Map();
 for(const r of l.records){
  const la=Number(r.Latitude),lo=Number(r.Longitude);
  if(!Number.isFinite(la)||!Number.isFinite(lo)||!inSaskatchewan(la,lo))continue;
  const k=la+","+lo,c=tally.get(k);
  if(c)c.n++;else tally.set(k,{la,lo,n:1});
 }
 const wb=(waterbodies||[]).find(w=>String(w.lid||"")===String(l.waterbodyId||"")&&inSaskatchewan(w.lat,w.lon));
 const cands=[...tally.values()];
 if(!cands.length)return wb?{la:wb.lat,lo:wb.lon}:null;
 const top=Math.max(...cands.map(c=>c.n)),best=cands.filter(c=>c.n===top);
 if(best.length>1&&wb)best.sort((a,b)=>distance(a.la,a.lo,wb.lat,wb.lon)-distance(b.la,b.lo,wb.lat,wb.lon));
 return best[0];
}
function buildLakes(){
 const groups=new Map();
 rows.forEach(r=>{const k=lakeKey(r);if(!groups.has(k))groups.set(k,{key:k,records:[],name:name(r),lat:Number(r.Latitude),lon:Number(r.Longitude),township:r.Geographic_Township||"",district:r.MNRF_District||"",waterbodyId:r.Waterbody_Location_Identifier||""});groups.get(k).records.push(r)});
 lakes=[...groups.values()].map(l=>{l.records.sort((a,b)=>(b.Stocking_Year||0)-(a.Stocking_Year||0));l.latestYear=Math.max(...l.records.map(r=>Number(r.Stocking_Year)||0));l.species=[...new Set(l.records.map(r=>r.Species).filter(Boolean))].sort();l.observedSpecies=[];l.advisoryMatches=[];l.present=l.present||[];l.stocked=true;const pin=lakePin(l);l.lat=pin?pin.la:NaN;l.lon=pin?pin.lo:NaN;return l}).filter(l=>Number.isFinite(l.lat)&&Number.isFinite(l.lon)).sort((a,b)=>b.latestYear-a.latestYear||a.name.localeCompare(b.name));
}
function updateDashboard(){
 const speciesCount=new Set(rows.map(r=>r.Species).filter(Boolean)).size;
 const latestYear=rows.reduce((m,r)=>Math.max(m,Number(r.Stocking_Year)||0),0);
 $("statLakes").textContent=num(lakes.filter(l=>l.stocked).length);
 $("statRecords").textContent=num(rows.length);
 $("statSpecies").textContent=num(speciesCount);
 $("statLatest").textContent=latestYear||"—";
 const age=$("dataAge");
 if(age)age.textContent=stockingBuilt?`${t("asOf")} ${stockingBuilt}.`:t("liveData");
}
function buildFilters(rebuild){
 const sel=$("species");
 if(rebuild){
  const keep=sel?sel.value:"";
  if(sel)sel.length=1;
  fillSpecies();
  if(sel)sel.value=keep;
  return;
 }
 fillSpecies();
 const yrs=[...new Set(rows.map(x=>x.Stocking_Year).filter(Boolean))].sort((a,b)=>b-a);
 const yr=$("year");
 if(yr)yrs.forEach(v=>yr.insertAdjacentHTML("beforeend",`<option>${v}</option>`));
}

function fillSpecies(){
 // The wheel has to offer the fish people actually go looking for, not only
 // the ones somebody happened to stock.
 const set=new Set(SPORT_SPECIES);
 rows.forEach(r=>{if(r.Species&&!NOT_ON_WHEEL.has(r.Species))set.add(r.Species)});
 lakes.forEach(l=>anglerSpecies(l.present).forEach(x=>set.add(x)));
 const all=[...set].sort((a,b)=>a.localeCompare(b));
 const opts=all.map(v=>`<option value="${esc(v)}">${esc(speciesLabel(v))}</option>`).join("");
 const sel=$("species");
 if(sel)sel.insertAdjacentHTML("beforeend",opts);
}

function apply(){
 if(currentView==="trips"){renderTrips();return}
 /* Camping is the other half of Explore. Everything that used to redraw the
    lake list -- data landing, a language switch, a location fix -- comes
    through here, so this one line keeps the Camping view current too. */
 if(currentView==="explore"&&exploreMode==="camping"){renderCamping();return}
 if(currentView==="favorites")renderFavParks();
 let q=(currentView==="favorites"&&$("favSearch")?$("favSearch").value:committed.q).trim().toLowerCase();
 const sp=committed.sp,yr=committed.yr,radius=committed.radius;
 // A town query is a centre, not a text to match — "belleville" matches no
 // lake, so leaving it in the text filter would guarantee zero results.
 const centre=currentView==="favorites"?userLoc:searchCentre();
 if(townOrigin&&currentView!=="favorites")q="";
 /* How many lakes the text and distance would have matched if the species and
    year wheels were not also applied. When that is more than zero and the
    result is zero, the wheels are the reason — and saying which one is the
    difference between "no lakes match these filters" and "Moira Lake is
    right there, but you have Brook Trout selected". This became a real trap
    in v2y, when the species wheel started persisting across launches: you
    can now arrive at a search carrying a filter you set yesterday. */
 suppressedByWheels=0;
 hiddenEmpty=0;
 const hideEmpty=currentView!=="favorites"&&!showEmptyWaters&&!q;
 shown=lakes.filter(l=>{
  if(currentView==="favorites"&&!favoriteKeys.has(l.key))return false;
  // My Lakes is exempt from the distance filter. #radius is shared with
  // Explore, and since v2n it defaults to 50 km — without this, saving a lake
  // and driving home would make it vanish from your own saved list.
  const useRadius=currentView!=="favorites";
  // Stocked and unstocked lakes always appear together, each labelled for
  // what it is. There used to be an "Include lakes that aren't stocked"
  // checkbox; it shipped checked, unchecking it hid four fifths of Ontario,
  // and the pills already tell the two apart at a glance.
  if(q&&!matchesQuery(l,q))return false;
  if(useRadius&&radius&&centre&&distance(centre[0],centre[1],l.lat,l.lon)>radius)return false;
  const okSpecies=!sp||l.species.includes(sp)||anglerSpecies(l.present).includes(sp);
  const okYear=!yr||l.records.some(r=>String(r.Stocking_Year)===yr);
  if(!okSpecies||!okYear){suppressedByWheels++;return false}
  if(hideEmpty&&!hasRecord(l)){hiddenEmpty++;return false}
  return true;
 });

 /* An explicit sort wins over everything else, including name relevance: if
    someone has asked for "most recently stocked", that is what they want to
    see, not what the search box thinks is the closest name match. */
 const explicit=committed.sort;
 if(explicit==="closest"&&centre){
  shown.sort((a,b)=>distance(centre[0],centre[1],a.lat,a.lon)-distance(centre[0],centre[1],b.lat,b.lon));
  render();return;
 }
 if(explicit==="recent"){
  shown.sort((a,b)=>(b.latestYear||0)-(a.latestYear||0)||a.name.localeCompare(b.name));
  render();return;
 }
 if(explicit==="quantity"){
  // Stocked totals only. An unstocked lake has no number to rank on, so it
  // sorts to the bottom rather than being silently dropped or counted as 0
  // alongside a lake that genuinely received no fish.
  const qty=l=>(l.records||[]).reduce((n,r)=>n+(Number(r.Number_of_Fish_Stocked)||0),0);
  shown.sort((a,b)=>qty(b)-qty(a)||a.name.localeCompare(b.name));
  render();return;
 }
 if(q){
  // With a query typed, closeness of the NAME match beats everything else —
  // "Rice Lake" should not sit below "Big Rice Lake" alphabetically.
  shown.forEach(l=>l._nameScore=nameScore(l,q));
  const byDist=(a,b)=>centre?distance(centre[0],centre[1],a.lat,a.lon)-distance(centre[0],centre[1],b.lat,b.lon):0;
  shown.sort((a,b)=>b._nameScore-a._nameScore||byDist(a,b)||a.name.localeCompare(b.name));
 }
 /* Default order is distance when there is anywhere to measure from, and the
    alphabet when there is not. It used to be stocking year, which quietly
    ranked every stocked lake above every unstocked one — and with only the
    first 250 results rendered, the unstocked lakes were all IN the results
    and all invisible, sorted behind up to 2,100 stocked lakes. Present but
    buried is indistinguishable from excluded. Recency ordering still exists;
    it is just something you ask for — the sort dropdown or the Recently
    Stocked shortcut — not something applied to people who didn't. */
 else if(centre)shown.sort((a,b)=>distance(centre[0],centre[1],a.lat,a.lon)-distance(centre[0],centre[1],b.lat,b.lon));
 else shown.sort((a,b)=>a.name.localeCompare(b.name));
 render();
}
function render(){
 syncClearButton();   // v4p: searched may have flipped since the last sync
 $("count").textContent=lakeCount(shown.length);
 /* "Filtering" means the person has narrowed something, which is why it hides
    the hero copy and the shortcut cards. The distance dropdown counts only
    when it differs from the default — v2n made 50 km the default and this
    line kept treating any value as a deliberate narrowing, so `filtering`
    was true from launch and the two shortcut buttons were hidden for good,
    while the prompt card went on telling people to tap them. */
 const radiusNarrowed=!!($("radius")&&$("radius").value&&$("radius").value!==DEFAULT_RADIUS);
 const filtering=!!(($("search").value||"").trim()||$("species").value||$("year").value||radiusNarrowed);
 document.body.classList.toggle("filtering",filtering&&currentView==="explore");
 const mc=$("mapCount");if(mc)mc.textContent=lakeCount(Math.min(shown.length,400))+" on the map";
 $("listTitle").textContent=currentView==="favorites"?t("myLakes")
  :currentView==="recentnear"?t("recentWithin100")
  :townOrigin?t("lakesNearTown").replace("{town}",townOrigin.name)
  :t("exploreStocked");

 // Nothing asked for yet: say what is available and how to reach it, rather
 // than showing an arbitrary 250 of it. My Lakes and Trips are exempt — those
 // views ARE their contents, and holding them back would just be broken.
 if(currentView==="explore"&&!searched){
  const ready=lakes.length;
  $("count").textContent=ready?t("readyToSearch").replace("{n}",num(ready)):t("loadingData");
  const mc0=$("mapCount");if(mc0)mc0.textContent="";
  $("results").innerHTML=`<div class="record searchPrompt">
   <b>${ready?t("searchPromptTitle").replace("{n}",num(ready)):t("loadingData")}</b>
   <span>${t("searchPromptSub")}</span>
   </div>`+locationPrompt();
  const dp0=$("distancePrompt");if(dp0)dp0.onclick=()=>locate(apply);
  markerLayer.clearLayers();
  return;
 }

 /* A search that ran before the lake index landed is not wrong, it is
    partial — and a partial list of lakes is the one thing this app must never
    present as complete. The note goes above the results, and disappears by
    itself when the index arrives and apply() runs again. */

 $("results").innerHTML=shown.slice(0,250).map((l,i)=>{
  const latest=l.records.filter(r=>Number(r.Stocking_Year)===l.latestYear),latestFish=latest.reduce((n,r)=>n+(Number(r.Number_of_Fish_Stocked)||0),0),fav=favoriteKeys.has(l.key);
  // An unstocked lake has no year and no stocking totals, so it gets its own
  // pill and its own meta line instead of a row of dashes.
  const listSpecies=displaySpecies(l);
  // The empty case is not one case. A stocked lake with no stocked species is
  // a data gap; an unstocked lake can be unsurveyed, forage-only, or keyed no
  // finer than a family. Each says a different thing to someone choosing a lake.
  const headGap=l.stocked?"none":speciesGap(l.present);
  const head=listSpecies.length?esc(listSpecies.slice(0,3).map(speciesLabel).join(" • "))+(listSpecies.length>3?` <span class="more">+${listSpecies.length-3}</span>`:"")
   :`<span class="nospecies">${t(headGap==="forage"?"headForageOnly":headGap==="unidentified"?"headUnidentified":"noSpeciesRecorded")}</span>`;
  const pill=l.stocked?`<span class="pill">${esc(l.latestYear||"—")}</span>`
   :`<span class="pill wild">${t("notStocked")}</span>`;
  // Zone and distance come first: with three Rice Lakes on screen they
  // are the only things that tell them apart.
  // Zone and distance identify the lake. Everything after them is
  // detail — with three Rice Lakes on screen these three are the answer.
  const where=[

   searchCentre()?`<span class="dist">${esc(distanceLabel(l))}</span>`:""
  ].join("");
  const meta=where+(l.stocked
   ?`<span>${num(latestFish)} stocked</span><span>${l.records.length} record${l.records.length===1?"":"s"}</span>`
   :`<span>${surveyMetaLabel(l)}</span>${depthFt(l.depthMax)?`<span>${depthFt(l.depthMax)} ft deep</span>`:""}`);
  return `<article class="record" data-i="${i}"><div class="topline"><div><h4>${esc(l.name)}</h4><div class="species">${head}</div></div><div class="cardactions">${pill}<button class="star ${fav?"saved":""}" data-fav="${esc(l.key)}" aria-label="Favourite">${fav?"★":"☆"}</button>${CAMP_CHEVRON}</div></div><div class="meta">${meta}</div></article>`;
 }).join("")||`<div class="record empty">${emptyMessage()}</div>`;
 /* The species plate used to live in Find Fish, which no longer exists. It
    belongs wherever a single species has been named — the same rule as before:
    a specific fish gets its plate, "All species" gets none, because the app
    would otherwise be choosing a fish on the angler's behalf. */
 // No plate over an empty list: a big confident fish above "0 lakes" reads as
 // a result rather than as decoration.
 const namedSpecies=shown.length?(committed.sp||(committed.q?knownSpeciesName(committed.q):null)):null;
 if(namedSpecies&&currentView==="explore"){
  const plate=plateFor(namedSpecies,"findPlate");
  if(plate)$("results").insertAdjacentHTML("afterbegin",plate);
 }
 $("results").insertAdjacentHTML("afterbegin",emptyWatersNote());
 const te=$("toggleEmpty");if(te)te.onclick=()=>setShowEmpty(!showEmptyWaters);
 $("results").insertAdjacentHTML("afterbegin",locationPrompt());
 document.querySelectorAll(".record[data-i]").forEach(el=>el.onclick=e=>{if(e.target.closest(".star"))return;const l=shown[+el.dataset.i];map.setView([l.lat,l.lon],11);detail(l)});
 document.querySelectorAll(".star").forEach(b=>b.onclick=e=>{e.stopPropagation();toggleFav(b.dataset.fav)});
 const dw=$("dropWheels");
 if(dw)dw.onclick=()=>{
  const sel=$("species");if(sel)sel.value="";
  const yr=$("year");if(yr)yr.value="";
  clearFiltersDirty();commitFilters();saveLastSearch();apply();
 };
 markerLayer.clearLayers();
 fitToResults();
 shown.slice(0,400).forEach(l=>{const m=L.circleMarker([l.lat,l.lon],{radius:8,color:"#13263C",weight:2,fillColor:l.stocked?"#C4941F":"#8FB6D6",fillOpacity:l.stocked?.92:.85}).addTo(markerLayer).bindPopup(`<b>${esc(l.name)}</b><br>${esc(displaySpecies(l).slice(0,4).map(speciesLabel).join(", "))}<br>${l.stocked?(t("latestStocking")+": "+esc(l.latestYear||"—")):t("notStocked")}`);m.on("click",()=>detail(l))});
}
function lakeCount(n){return num(n)+" "+(n===1?t("lakeOne"):t("lakeMany"))}

/* ---------------------------------------------------------------------------
   Search matching.

   The old filter did a plain substring test, so "rice lake" matched
   "Maurice Lake" and "Price Lake" — the query sits inside both of those words.
   Matching is now anchored to word starts: a token must begin a word.

     "rice lake"  -> Rice Lake, Big Rice Lake, Little Rice Lake
                     NOT Maurice Lake, NOT Price Lake
     "walle"      -> Walleye        (still forgiving while you type)
     "brook tr"   -> Brook Trout

   Every token has to match somewhere, in any order, across the lake's name,
   district and species.
--------------------------------------------------------------------------- */
function searchWords(v){
 return String(v||"").toLowerCase()
  .replace(/[^a-z0-9\s]+/g," ")
  .split(/\s+/).filter(Boolean);
}

/* Does `toks` appear as a run of consecutive words in `words`?

   Only the LAST token is a prefix match — that is the word still being typed.
   Every earlier token must match a whole word. Without that, "pine lake"
   matched "Pineapple Lake", which is the same class of wrong answer as
   "Maurice Lake". */
function phraseIn(words,toks){
 if(!toks.length)return true;
 const last=toks.length-1;
 for(let i=0;i+toks.length<=words.length;i++){
  let ok=true;
  for(let j=0;j<toks.length;j++){
   const w=words[i+j],t=toks[j];
   if(j===last?!w.startsWith(t):w!==t){ok=false;break}
  }
  if(ok)return true;
 }
 return false;
}

/* Fields are matched separately so a phrase cannot straddle two of them —
   otherwise "trout district" could match a Trout in one field and a District
   in another and look like a hit. */
function searchFields(l){
 /* Townships are gone. The boundaries came from a live government layer and
    could not be trusted — lakes were coming back in the wrong township, and a
    confidently wrong answer is worse than no answer. The Fisheries Management
    Zone does the job that mattered (it is what the regulations are written
    against), and whereLine() says "about 3.3 km SE of Madoc", which is what
    people actually wanted from a township anyway. */
 return [l.name,l.district,...(l.species||[]),...anglerSpecies(l.present)]
  .filter(Boolean).map(searchWords);
}

function matchesQuery(l,q){
 const toks=searchWords(q);
 if(!toks.length)return true;
 return searchFields(l).some(f=>phraseIn(f,toks));
}

/* Rank so an exact name lands above a lake that merely contains the phrase. */
function nameScore(l,q){
 const toks=searchWords(q);
 if(!toks.length)return 0;
 const name=searchWords(l.name);
 const joined=name.join(" "),query=toks.join(" ");
 if(joined===query)return 4;                       // Pine Lake
 if(joined.startsWith(query+" "))return 3;         // Pine Lake (Unofficial Name)
 if(phraseIn(name,toks))return 2;                  // Big Pine Lake
 return 1;                                         // matched on species or township
}

/* Distance was simply absent with no location granted, which reads as a
   missing feature rather than a missing permission. Ask for it instead. */
function locationPrompt(){
 if(userLoc)return "";
 return `<button type="button" id="distancePrompt" class="distPrompt">
  <b>${t("turnOnLocation")}</b><span>${t("turnOnLocationSub")}</span></button>`;
}
/* Every one of these was hardcoded English until v2m, so the empty states —
   the moments the app most needs to explain itself — were the least
   translated part of it. They also stay distinct rather than collapsing into
   one "nothing here": no saved lakes, no location, no data yet and no match
   are four different situations. */
function emptyMessage(){
 if(currentView==="favorites")return t("emptyFavorites");
 if(currentView==="recentnear"&&!userLoc)return t("emptyNeedLocation");
 if(!lakes.length)return t("emptyNoDataYet");
 if(liveBusy)return t("emptySearchingProvince");
 if(!userLoc&&knownSpeciesName($("search").value))return t("emptySpeciesNeedsLocation");
 /* The wheels removed everything the text and distance found. Name them, and
    offer to drop them, rather than blaming "these filters" in general. */
 if(suppressedByWheels>0){
  const sp=committed.sp,yr=committed.yr;
  const what=sp&&yr?`${speciesLabel(sp)} + ${yr}`:sp?speciesLabel(sp):yr;
  return `${t("emptyWheelsHid").replace("{n}",num(suppressedByWheels)).replace("{what}",esc(what))}
   <button id="dropWheels" class="inlineClear">${t("clearThose")}</button>`;
 }
 return t("emptyNoMatch");
}
function toggleFav(key){favoriteKeys.has(key)?favoriteKeys.delete(key):favoriteKeys.add(key);storeSave("sksl-favorites",JSON.stringify([...favoriteKeys]));persistDurable();apply()}

/* MANITOBA: there is no per-zone regulations URL. Manitoba publishes one
   Anglers' Guide PDF for the whole province. Every regulation link in this app
   points at it. */
function regulationUrl(){return SK_ANGLERS_GUIDE}


const SK_REGS_UPDATED="2026-04-01";
const ECCC_ALERTS_API="https://api.weather.gc.ca/collections/weather-alerts/items";
const ECCC_WEATHER_HOME="https://weather.gc.ca/";

/* Environment Canada active alerts for the area around a lake. Ported from
   Ontario v7n in mtb-v1p: the weather card called this but it was never
   brought across, so the box sat on "Checking..." forever. It throws on
   failure so the caller can tell "checked, nothing active" from "could not
   check". A quarter-degree box is roughly 25-30 km around the lake: alerts
   are issued by region, so a point query would miss most of them. */
async function weatherAlertsForLake(l){
 if(!l||!isFinite(l.lat)||!isFinite(l.lon))throw new Error("no coordinates");
 const d=0.25;
 const bbox=[(l.lon-d).toFixed(4),(l.lat-d).toFixed(4),
             (l.lon+d).toFixed(4),(l.lat+d).toFixed(4)].join(",");
 const url=`${ECCC_ALERTS_API}?bbox=${encodeURIComponent(bbox)}&f=json&limit=20`;
 const ctl=(typeof AbortController!=="undefined")?new AbortController():null;
 const timer=ctl?setTimeout(()=>ctl.abort(),8000):null;
 try{
  const r=await fetch(url,ctl?{signal:ctl.signal}:undefined);
  if(!r.ok)throw new Error("alerts HTTP "+r.status);
  const j=await r.json();
  /* an answer without a list is a failed check, not a clear sky */
  if(!Array.isArray(j&&j.features))throw new Error("alerts: no list");
  const feats=j.features;
  /* The collection carries ended and cancelled bulletins too. */
  return feats.filter(f=>{
   const st=String(((f||{}).properties||{}).status||"").toLowerCase();
   return st!=="ended"&&st!=="cancelled"&&st!=="canceled";
  });
 } finally { if(timer)clearTimeout(timer); }
}


function officialRuleSource(){return SK_ANGLERS_GUIDE}
/* MANITOBA: the Ontario zone-rule engine is GONE, not disabled.

   It keyed catch limits on l.fmz. Manitoba's waterbody layer publishes a ZONE
   number (14 or 15) that the build script used to write into fmz. Ontario also
   has an FMZ 14 and 15, so every lookup SUCCEEDED and the app rendered Ontario
   limits under a zone number the Manitoba angler recognised as their own.
   Ontario FMZ 14 is the Lake Simcoe area. Nothing about it applies here.

   Manitoba publishes one Anglers' Guide PDF for the province, keyed to named
   fishing divisions, not numbered zones, and it is not machine-readable. So
   this app shows NO numeric limit for Manitoba and links to the Guide. A blank
   is honest; a wrong number gets somebody charged or a fishery damaged. */
function canonicalSpecies(s){return String(s||"").trim()}
function regulationConfidence(){return {level:"official",label:"Official Saskatchewan rule required"}}

let fullRegs=null,fullRegsLoaded=false,zoneRuleIndex=new Map(),exceptionIndex=new Map(),additionalIndex=new Map();

/* Regulations go stale on a schedule, and stale fishing rules are the one
   thing in this app that could put someone on the wrong side of the law.

   Ontario publishes a new summary each year and the new rules take effect on
   1 January, so the bundled file is good through 31 December of its own year
   and not a day after. Updating the data on 1 January is not enough on its
   own: App Store review takes days, people update when they feel like it, and
   an angler at a lake with no signal is running whatever copy was last
   cached — which is offline-first working exactly as designed.

   So the app checks rather than trusting the calendar. The year is read from
   the file's own metadata rather than hardcoded, so regenerating the data is
   all that is needed to clear the warning. */
const REGS_YEAR_FALLBACK=2026;
function regsYear(){
 const y=fullRegs&&fullRegs.meta&&Number(fullRegs.meta.year);
 return Number.isFinite(y)&&y>2000?y:REGS_YEAR_FALLBACK;
}
function regsStale(){
 // Stale from 1 January of the year after the data's own year.
 return new Date().getFullYear()>regsYear();
}
/* One banner, used everywhere regulations are shown. Empty while current, so
   it costs nothing and cannot be forgotten in one place and not another. */
function regsStaleNote(){
 /* MANITOBA (mtb-v1p): always empty. The app shows no limits or seasons, so
    there is nothing that can go stale; the banner would otherwise have
    appeared on every lake sheet from 1 January. */
 return "";
 if(!regsStale())return "";
 return `<div class="record staleRegs">${t("regsStale")
   .replace("{year}",regsYear())
   .replace("{now}",new Date().getFullYear())}</div>`;
}
/* MANITOBA: disabled. This loaded ontario-regulations-2026.json, which is no
   longer shipped. Left as an early return rather than deleted so the two
   provincial apps still diff cleanly. */
async function loadFullRegulations(){return}
function fullRuleFor(l,species){
 const sp=canonicalSpecies(species), wli=String(l.waterbodyId||"");
 const ex=(exceptionIndex.get(wli)||[]).filter(r=>!r.species||canonicalSpecies(r.species)===sp);
 const add=(additionalIndex.get(wli)||[]).filter(r=>!r.species||canonicalSpecies(r.species)===sp);
 const zone=zoneRuleIndex.get(`${l.fmz}|${sp}`)||null;
 return {sp,zone,exceptions:ex,additional:add,general:fullRegs&&fullRegs.zoneGeneral?fullRegs.zoneGeneral[String(l.fmz)]||{}:{}};
}
/* MANITOBA: one card, no numbers.

   Ontario's version had three tiers — imported workbook rule, verified zone
   rule, unverified fallback — all keyed on FMZ. None of that exists here.
   Manitoba's Guide is a PDF organised by fishing division and by named
   waterbody exception, so the app cannot resolve a limit for a given lake and
   species without guessing. It does not guess. */
function fullRegCard(l,species){
 const sp=species&&species!=="Fish"?esc(speciesLabel(species)):t("regsThisLake");
 return `<div class="regCard">
   <div class="regTitle"><b>\u{1F3A3} ${sp}</b><span>${t("regsGuideTag")}</span></div>
   ${l&&l.specialReg?`<p class="regWarning"><b>${t("regsSpecial")}</b></p>`:""}
   <p class="regWarning">${t("regsNoNumbers")}</p>
   <div class="regActions"><a target="_blank" rel="noopener" href="${SK_SPECIAL_REGS}">${t("regsSpecialBtn")}</a>
   <a target="_blank" rel="noopener" href="${SK_LIMITS}">${t("regsLimitsBtn")}</a>
   <a target="_blank" rel="noopener" href="${SK_ANGLERS_GUIDE}">${t("regsOpenGuide")}</a></div>
   <div class="sourceStamp">${t("regsStamp")}</div>
 </div>`;
}
const exactRuleCard=fullRegCard, regulationCard=fullRegCard;

/* ---------------------------------------------------------------------------
   Per-species limits, from tapping a species.

   Ontario's zone tables list limits under ~20 regulation CATEGORIES, while
   survey and stocking data name the actual fish. "Black Crappie" has to become
   "Crappie", "Walleye" has to become "Walleye and Sauger or any combination",
   and so on, or the lookup silently misses.

   Everything in this map is a grouping Ontario's own summary uses. Where a
   species is not confidently mappable — rock bass, suckers, shiners, sculpin,
   most baitfish — it is deliberately LEFT OUT, and the app says the zone table
   does not list a limit for it rather than guessing one. A wrong limit shown
   confidently is the worst thing this app can do: somebody keeps a fish on it.
--------------------------------------------------------------------------- */

/* Ontario sport fish, for the species wheel. Every one of these resolves to a
   regulation category, so picking any of them can show a limit. Species the
   app discovers in stocking or survey data are merged in on top. */
/* SASKATCHEWAN: only fish that are in Saskatchewan's own records, so no pick
   on the wheel is a dead end. No muskellunge, crappie or sunfish here. */
const SPORT_SPECIES=["Arctic Grayling","Brook Trout","Brown Trout","Burbot","Goldeye",
 "Lake Sturgeon","Lake Trout","Lake Whitefish","Northern Pike","Rainbow Trout","Sauger",
 "Smallmouth Bass","Splake","Tiger Trout","Walleye","Yellow Perch"];
/* Stocking-table entries that are not something to go fishing for. They stay
   in a lake's history; they are kept off the species wheel. */
const NOT_ON_WHEEL=new Set(["Baitfish","Crayfish"]);

const REG_CATEGORY={
 "black crappie":"Crappie",
 "white crappie":"Crappie",
 "crappie":"Crappie",
 "walleye":"Walleye and Sauger or any combination",
 "sauger":"Walleye and Sauger or any combination",
 /* Bass are listed as a combined category in 18 of Ontario's 20 zones; only
    zone 20 breaks them out separately. Both candidates are listed here, most
    common first, and the zone decides which one actually applies. */
 "largemouth bass":["Largemouth and Smallmouth Bass or any combination","Largemouth Bass"],
 "smallmouth bass":["Largemouth and Smallmouth Bass or any combination","Smallmouth Bass"],
 "northern pike":"Northern Pike",
 "muskellunge":"Muskellunge",
 "musky":"Muskellunge",
 "yellow perch":"Yellow Perch",
 "lake trout":"Lake Trout",
 "brook trout":"Brook Trout",
 "speckled trout":"Brook Trout",
 "brown trout":"Brown Trout",
 "rainbow trout":"Rainbow Trout",
 "steelhead":"Rainbow Trout",
 "splake":"Splake",
 "lake whitefish":"Lake Whitefish",
 "lake sturgeon":"Lake Sturgeon",
 "channel catfish":"Channel Catfish",
 "atlantic salmon":"Atlantic Salmon",
 "chinook salmon":"Pacific Salmon",
 "coho salmon":"Pacific Salmon",
 "pink salmon":"Pacific Salmon",
 "lake herring":"Lake Herring (Cisco)",
 "cisco":"Lake Herring (Cisco)",
 "lake herring (cisco)":"Lake Herring (Cisco)",
 "pumpkinseed":"Sunfish",
 "bluegill":"Sunfish"
};

function regCategoriesFor(species){
 const k=String(species||"").trim().toLowerCase();
 const v=REG_CATEGORY[k];
 if(!v)return [];
 return Array.isArray(v)?v:[v];
}

/* Resolve to the category this zone's table actually carries. A species can
   sit under different groupings from zone to zone, so a single fixed name
   silently misses wherever the grouping differs. When no candidate matches,
   the first is returned so the caller still reports the zone table as not
   listing a limit rather than guessing one. */
function regCategoryFor(species,fmz){
 const cands=regCategoriesFor(species);
 if(!cands.length)return null;
 if(fmz)for(const c of cands)if(zoneRuleIndex.get(`${fmz}|${c}`))return c;
 return cands[0];
}

/* Everything known about one species on one lake. */
function speciesRule(l,species){
 const cat=regCategoryFor(species,l.fmz);
 const cats=regCategoriesFor(species);
 const wli=String(l.waterbodyId||"").trim();
 // A waterbody exception overrides the zone table, so it is looked up first
 // and reported even when it carries no species of its own.
 const ex=(exceptionIndex.get(wli)||[]).filter(r=>!r.species||
   cats.includes(canonicalSpecies(r.species))||String(r.species).toLowerCase()===String(species).toLowerCase());
 const extra=(additionalIndex.get(wli)||[]).filter(r=>!r.species||
   cats.includes(canonicalSpecies(r.species))||String(r.species).toLowerCase()===String(species).toLowerCase());
 const zone=cat&&l.fmz?zoneRuleIndex.get(`${l.fmz}|${cat}`)||null:null;
 return {species,category:cat,zone,exceptions:ex,additional:extra};
}

/* MANITOBA: the species drawer no longer resolves a limit. Same reason as the
   lake card — Manitoba's limits live in a PDF keyed to fishing divisions and
   named waterbody exceptions, and a guessed limit is the worst thing this app
   could show. The drawer still opens; it just sends people to the Guide. */
function speciesRuleCard(l,species){
 return `<div class="ruleDrawer">
  ${plateFor(species,"plate")}
  <div class="ruleHead"><b>${esc(speciesLabel(species))}</b><span>${t("regsGuideTag")}</span></div>
  <p class="setNote">${t("regsNoNumbers")}</p>
  <a class="ruleLink" target="_blank" rel="noopener" href="${SK_ANGLERS_GUIDE}">${t("regsOpenGuide")}</a>
 </div>`;
}

/* Delegated so it keeps working for chips rendered after this runs. */
function wireSpeciesChips(){
 const sheet=$("detail");if(!sheet)return;
 sheet.onclick=e=>{
  const chip=e.target.closest("[data-sprule]");
  if(!chip)return;
  const open=chip.classList.contains("open");
  sheet.querySelectorAll("[data-sprule].open").forEach(c=>c.classList.remove("open"));
  sheet.querySelectorAll(".ruleDrawer").forEach(d=>d.remove());
  if(open)return;
  chip.classList.add("open");
  const lake=lakes.find(x=>x.key===chip.dataset.lakekey);
  if(!lake)return;
  chip.insertAdjacentHTML("afterend",speciesRuleCard(lake,chip.dataset.sprule));
 };
}

/* The one-line survey summary on a result row. Three different facts, three
   different sentences — see speciesGap(). */
function surveyMetaLabel(l){
 const shownSp=anglerSpecies(l.present);
 if(shownSp.length)return shownSp.length+" "+t(shownSp.length===1?"speciesRecordedOne":"speciesRecordedMany");
 const gap=speciesGap(l.present);
 return gap==="none"?t("metaNoSurvey"):gap==="unidentified"?t("metaUnidentified"):t("metaForageOnly");
}

function presentBlock(l){
 const sp=anglerSpecies(l.present);
 const facts=[
  depthFt(l.depthMax)?[t("maxDepth"),depthFt(l.depthMax)+" ft"]:null,
  depthFt(l.depthMean)?[t("meanDepth"),depthFt(l.depthMean)+" ft"]:null,
  l.areaHa?[t("surfaceArea"),num(l.areaHa)+" ha"]:null,
  l.clarity?[t("waterClarity"),l.clarity+" m"]:null,
  l.thermal?[t("thermalRegime"),thermalLabel(l.thermal)]:null
 ].filter(Boolean);
 const gap=speciesGap(l.present);
 if(!sp.length&&!facts.length&&l.stocked)return "";

 // A blank list is never "no fish". There are three separate reasons a list
 // can come back empty and they are three different facts:
 //
 //   none          nobody has surveyed this lake
 //   forage        surveyed, but only baitfish were recorded
 //   unidentified  surveyed, but the records stop at family or genus
 //
 // Saying "only baitfish" about a lake whose record reads "Pikes" would be a
 // lie — there IS a pike-family fish in there, ARA just never keyed it. Each
 // case gets its own sentence, and each keeps the ARA link so a curious angler
 // is never stonewalled.
 const list=sp.length
  ?`<div class="speciesGrid">${sp.map(x=>`<button type="button" class="spChip" data-sprule="${esc(x)}" data-lakekey="${esc(l.key)}">${esc(speciesLabel(x))}<i aria-hidden="true">›</i></button>`).join("")}</div>`
  :`<p class="setNote">${t(gap==="none"?"surveyNone":gap==="unidentified"?"surveyUnidentified":"surveyForageOnly")}</p>`;

 return `<div class="infoCard">
  <h3>${t("fishPresentHead")}</h3>
  <p class="panelNote">${t("fishPresentSub")}${l.stocked?" "+t("fishPresentSeparate"):""} ${t("fishPresentTap")}</p>
  ${list}
  ${facts.length?`<div class="detailgrid">${facts.map(f=>`<div><small>${f[0]}</small>${esc(String(f[1]))}</div>`).join("")}</div>`:""}
 </div>`;
}

function detail(l){
 /* Re-renders of the same sheet (favouriting, weather landing) must not
    inflate the count, so only a genuine change of lake is an "open". */
 if(l.key!==detailLakeKey)noteLakeSheetOpened();
 recentLakes=[l.key,...recentLakes.filter(k=>k!==l.key)].slice(0,10);storeSave("sksl-recent",JSON.stringify(recentLakes));persistDurable();
 const fav=favoriteKeys.has(l.key),history=l.records.map(r=>`<div class="historyrow"><div><b>${esc(r.Stocking_Year||"—")}</b><span>${esc(r.Species?speciesLabel(r.Species):t("speciesUnavailable"))}</span></div><div class="historyright"><b>${Number(r.Number_of_Fish_Stocked)>0?num(r.Number_of_Fish_Stocked):"—"}</b><span>${esc(r.Developmental_Stage?stageLabel(r.Developmental_Stage):"")}</span></div></div>`).join("");
 $("detail").innerHTML=`<div class="detailhead"><div><h2>${esc(l.name)}</h2><div class="species">${esc(displaySpecies(l).slice(0,6).map(speciesLabel).join(" • "))}${displaySpecies(l).length>6?` <span class="more">+${displaySpecies(l).length-6}</span>`:""}</div></div><button class="bigstar ${fav?"saved":""}" id="detailFav">${fav?"★":"☆"}</button></div>
 ${whereLine(l)}
 ${todayCard(l)}
 <div class="detailMapBlock"><div class="detailMapHead"><div class="baseSwitch detailBaseSwitch" role="group" aria-label="Basemap"><button type="button" data-dbase="map">${t("baseMap")}</button><button type="button" data-dbase="topo">${t("baseTopo")}</button></div></div>
 <div class="detailMapWrap"><div id="detailMap" role="img" aria-label="${t('lakeMapLabel')}"></div><button type="button" class="mapExpand detailMapExpand" aria-label="${t("expandMap")}">${EXPAND_ICON}</button></div></div>
 <div class="detailgrid">${l.stocked?`<div><small>${t("latestStocking")}</small><b>${esc(l.latestYear||"—")}</b></div><div><small>${t("stockingRecordsLbl")}</small><b>${l.records.length}</b></div>`:`<div><small>${t("stockingLbl")}</small><b>${t("notStocked")}</b></div>`}${userLoc?`<div><small>${t("distanceFromYou")}</small><b>${esc(distanceLabel(l))}</b></div>`:""}${l.district?`<div><small>${t("fishingDivision")}</small><b>${esc(l.district)}</b></div>`:""}
 <div><small>${t("waterbodyIdLbl")}</small><b>${esc(l.waterbodyId||"—")}</b></div></div>
 <a class="zoneAction" target="_blank" rel="noopener" href="${SK_ANGLERS_GUIDE}">${t("regsOpenGuide")}</a>
 ${regsStaleNote()}
${presentBlock(l)}
 <button class="tripStart" id="startTrip">${t("startTripBtn")}</button>
 <button class="shareLakeBtn" id="shareLakeBtn" type="button">${t("shareLake")}</button>
 ${(parksLoaded||nearbyLoaded)?`<button class="shareLakeBtn" id="lakeCampBtn" type="button">${t("campNearLakeBtn")}</button>`:""}
 <div id="lake-rules" class="tabAnchor"></div>${fullRegCard(l,l.species[0]||"Fish")}
 <div id="lake-eating" class="tabAnchor"></div><div class="infoCard"><h3>\u{1F37D}\uFE0F ${t("eatingGuide")}</h3>${advisoryPanel(l)}</div>
 <div id="lake-species" class="tabAnchor"></div>
 <div id="lake-depth" class="tabAnchor"></div><div class="infoCard"><h3>🌊 ${t("lakeDepth")}</h3><p>${depthFt(l.depthMean)?t("depthKnown").replace("{mean}",esc(depthFt(l.depthMean))):t("depthUnknown")}</p><p class="helpNote">${t("depthNotForNav")}</p></div>
 <div id="lake-stocking" class="tabAnchor"></div>${l.records.length?`<h3>${t("stockingHistory")}</h3>`:""}<div class="history">${history}</div>
 ${accessCard(l)}
 <div id="lake-camping" class="tabAnchor"></div>${lakeCampingCard(l)}
 <div class="infoCard"><h3>${t("fishingInfo")}</h3><p>${t("fishingInfoText")}</p>
 <div class="actionstack">
 <a class="secondaryAction" target="_blank" rel="noopener" href="${SK_ANGLERS_GUIDE}">${t("regsOpenGuide")}</a>
 <a class="secondaryAction" target="_blank" rel="noopener" href="${SK_LICENCE}">${t("buyLicence")}</a>
 </div></div>
 <a class="directions" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lon}">${t("getDirections")}</a>`;
 wireSpeciesChips();
 detailLakeKey=l.key;
 $("sheet").classList.remove("hidden");$("detailFav").onclick=()=>{toggleFav(l.key);detail(l)};
 showDetailMap(l);

 /* MANITOBA: nothing to fetch. The advisory panel is static prose and a link.
    The 11 MB Ontario advisory file is no longer shipped. */
 const st=$("startTrip");if(st)st.onclick=()=>startTrip(l);
 const sh=$("shareLakeBtn");if(sh)sh.onclick=()=>shareLake(l);
 /* The parks and campground cards sit a long scroll down the sheet. */
 const lcb=$("lakeCampBtn");if(lcb)lcb.onclick=()=>{const a=$("lake-camping");if(a)a.scrollIntoView({behavior:"smooth",block:"start"})};
 wireAdvisory(l);wireToday(l);
 document.querySelectorAll("[data-laketab]").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("[data-laketab]").forEach(x=>x.classList.remove("active"));b.classList.add("active");
  const id=b.dataset.laketab, target=id==="trips"?st:$("lake-"+id);
  if(target)target.scrollIntoView({behavior:"smooth",block:"start"});
 });
}
function saveTrips(){storeSave("sksl-trips",JSON.stringify(trips));persistDurable()}

/* Units. Measurements are stored canonically in centimetres and kilograms and
   converted only for display, so switching the setting reinterprets nothing —
   a fish logged at 45 cm reads 17.7 in and still weighs what it weighed. */
function currentUnits(){return localStorage.getItem("sksl-units")==="imperial"?"imperial":"metric"}
function setUnits(u){localStorage.setItem("sksl-units",u==="imperial"?"imperial":"metric")}
const CM_PER_IN=2.54, LB_PER_KG=2.20462262;
function lenOut(cm){const n=Number(cm);if(!isFinite(n)||!n)return null;return currentUnits()==="imperial"?n/CM_PER_IN:n}
function lenIn(v){const n=parseFloat(v);if(!isFinite(n)||n<=0)return null;return currentUnits()==="imperial"?n*CM_PER_IN:n}
function wtOut(kg){const n=Number(kg);if(!isFinite(n)||!n)return null;return currentUnits()==="imperial"?n*LB_PER_KG:n}
function wtIn(v){const n=parseFloat(v);if(!isFinite(n)||n<=0)return null;return currentUnits()==="imperial"?n/LB_PER_KG:n}
function lenUnit(){return currentUnits()==="imperial"?t("unitIn"):t("unitCm")}
function wtUnit(){return currentUnits()==="imperial"?t("unitLb"):t("unitKg")}
function num1(n){return n==null?"":(Math.round(n*10)/10).toString()}

/* Trips written before v2j kept length as a free-text string of centimetres
   and had no weight or checklist. Read them forward rather than dropping the
   data — someone's logbook is the least disposable thing in the app. */
function migrateTrips(){
 let touched=false;
 trips.forEach(tr=>{
  if(!Array.isArray(tr.catches))tr.catches=[];
  tr.catches.forEach(c=>{
   if(c.lenCm==null&&c.size!=null&&c.size!==""){const n=parseFloat(c.size);if(isFinite(n)&&n>0){c.lenCm=n;touched=true}}
   if(c.wtKg===undefined){c.wtKg=null;touched=true}
  });
  if(!Array.isArray(tr.checklist)){tr.checklist=defaultChecklist();touched=true}
 });
 if(touched)saveTrips();
 /* the tidy-up above is not an edit by the person */
 if(!durableReady)bootStore["sksl-trips"]=storedRaw("sksl-trips");
}

/* Default gear list. Items are stored by key, not by label, so the list still
   reads correctly after a language switch. Custom items store their own text
   because there is nothing to translate them against. */
const CHECKLIST_KEYS=["licence","rodReel","tackle","lineHooks","bait","netPliers","measure",
 "pfd","firstAid","sunProtection","rainGear","waterFood","phonePower","floatPlan","garbageBag"];
function defaultChecklist(){return CHECKLIST_KEYS.map((k,i)=>({id:i+1,key:k,done:false}))}
function checklistLabel(item){return item.key?t("chk_"+item.key):(item.label||"")}

function tripLake(tr){return lakes.find(l=>l.key===tr.lakeKey)}
function startTrip(l,list){
 /* Tapping "Start a fishing trip" twice on the same lake used to make two
    trips, and nothing on the lake sheet showed one was already running — so
    a stray tap left an empty duplicate in the logbook forever. If a trip for
    this lake is still open, that is the trip you meant. */
 const open=trips.find(x=>!x.ended&&x.lakeKey===l.key);
 if(open){$("sheet").classList.add("hidden");openTrip(open.id);toast(t("tripAlreadyOpen"));return}
 const trip={id:Date.now(),lakeKey:l.key,lakeName:l.name,lat:l.lat,lon:l.lon,fmz:l.fmz||null,
  started:new Date().toISOString(),ended:null,catches:[],notes:"",checklist:list?list.map(i=>Object.assign({},i)):defaultChecklist()};
 trips.unshift(trip);saveTrips();$("sheet").classList.add("hidden");openTrip(trip.id);
}

/* ---- Catch photos (v8n) ------------------------------------------------
   One picture per catch. It is made smaller on the phone, which also drops
   the position the camera wrote into the file, and it is kept where the
   logbook is kept: a file in the app's Documents folder (see PhotoStore in
   StorageBridge.swift), or the browser's own store on the website. A catch
   holds only the photo's id, so the logbook itself stays small. */
const PHOTO_MAX=1280,PHOTO_Q=0.8,PHOTO_ID=/^[a-z0-9]{4,40}$/,PHOTO_BRAND="Saskatchewan Stocked Lakes";
const photoUrls=new Map(),photoWaiters={};
let photoDbP=null,photoPending=null;
function photoNewId(){return "p"+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function photoDb(){
 return photoDbP||(photoDbP=new Promise((res,rej)=>{
  const r=indexedDB.open("sksl-photos",1);
  r.onupgradeneeded=()=>r.result.createObjectStore("photos");
  r.onsuccess=()=>res(r.result);r.onerror=()=>{photoDbP=null;rej(r.error)};
 }));
}
function photoIdb(mode,fn){
 return photoDb().then(db=>new Promise((res,rej)=>{
  const tx=db.transaction("photos",mode),rq=fn(tx.objectStore("photos"));
  tx.oncomplete=()=>res(rq&&rq.result);tx.onerror=tx.onabort=()=>rej(tx.error);
 }));
}
function photoB64(blob){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(",")[1]||"");r.onerror=()=>rej(r.error);r.readAsDataURL(blob)})}
function photoFromB64(b64){const s=atob(b64),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new Blob([a],{type:"image/jpeg"})}
function photoForgetUrl(id){const u=photoUrls.get(id);if(u){URL.revokeObjectURL(u);photoUrls.delete(id)}}
/* iOS answers a save here; no answer in 15 seconds counts as not saved. */
window.__nativePhotoSaved=(id,ok)=>{const w=photoWaiters[id];if(w){delete photoWaiters[id];w(!!ok)}};
window.__nativeShareFailed=()=>toast(t("photoShareFail"));
async function photoPut(id,blob){
 if(!PHOTO_ID.test(id))throw new Error("photo id");
 const br=nativeBridge("photoStore");
 if(br){
  const data=await photoB64(blob);
  const ok=await new Promise(res=>{
   photoWaiters[id]=res;
   setTimeout(()=>{if(photoWaiters[id]){delete photoWaiters[id];res(false)}},15000);
   br.postMessage({op:"save",id,data});
  });
  if(!ok)throw new Error("photo not saved");
 }else await photoIdb("readwrite",s=>s.put(blob,id));
 photoForgetUrl(id);
}
async function photoGet(id){
 if(!PHOTO_ID.test(String(id)))return null;
 try{
  if(nativeBridge("photoStore")){
   const r=await fetch("__storage/photos/"+id+".jpg",{cache:"no-store"});
   return r.ok?new Blob([await r.arrayBuffer()],{type:"image/jpeg"}):null;
  }
  return (await photoIdb("readonly",s=>s.get(id)))||null;
 }catch(e){return null}
}
function photoDel(id){
 if(!PHOTO_ID.test(String(id)))return;
 photoForgetUrl(id);
 const br=nativeBridge("photoStore");
 if(br){try{br.postMessage({op:"delete",id})}catch(e){}}
 else photoIdb("readwrite",s=>s.delete(id)).catch(()=>{});
}
function photoForget(list){(list||[]).forEach(c=>{if(c&&c.photo)photoDel(c.photo)})}
async function photoUrl(id){
 if(photoUrls.has(id))return photoUrls.get(id);
 const b=await photoGet(id);if(!b)return "";
 if(!photoUrls.has(id))photoUrls.set(id,URL.createObjectURL(b));
 return photoUrls.get(id);
}
function photoFill(root){
 root.querySelectorAll("img[data-photo]").forEach(async img=>{
  const u=await photoUrl(img.dataset.photo);
  if(u)img.src=u;else{const box=img.closest(".catchPhoto");if(box)box.classList.add("missing")}
 });
}
function photoLoad(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error("image"));i.src=src})}
function photoCanvasBlob(c){return new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error("canvas")),"image/jpeg",PHOTO_Q))}
async function photoShrink(file){
 const src=URL.createObjectURL(file);
 try{
  const img=await photoLoad(src),k=Math.min(1,PHOTO_MAX/Math.max(img.naturalWidth,img.naturalHeight));
  const c=document.createElement("canvas");
  c.width=Math.max(1,Math.round(img.naturalWidth*k));c.height=Math.max(1,Math.round(img.naturalHeight*k));
  c.getContext("2d").drawImage(img,0,0,c.width,c.height);
  return await photoCanvasBlob(c);
 }finally{URL.revokeObjectURL(src)}
}
/* The phone's own sheet: take a photo or pick one. Nothing happens on Cancel. */
function photoPick(){
 return new Promise(res=>{
  let inp=$("photoPick");
  if(!inp){
   inp=document.createElement("input");inp.type="file";inp.accept="image/*";inp.id="photoPick";inp.className="photoPick";
   inp.tabIndex=-1;inp.setAttribute("aria-hidden","true");document.body.appendChild(inp);
  }
  inp.value="";
  inp.onchange=()=>{const f=inp.files&&inp.files[0];res(f||null)};
  inp.click();
 });
}
async function photoChoose(){
 const f=await photoPick();if(!f)return null;
 try{return await photoShrink(f)}catch(e){toast(t("photoBad"));return null}
}
function photoPendingClear(){if(photoPending){URL.revokeObjectURL(photoPending.url);photoPending=null}}

/* ---- on a catch ---- */
function catchPhotoMarkup(c){
 const has=!!c.photo&&PHOTO_ID.test(String(c.photo));
 return `${has?`<button type="button" class="catchPhoto" data-sharephoto="${esc(c.id)}" aria-label="${t("photoShare")}"><img data-photo="${esc(c.photo)}" alt="${esc(t("photoAlt").replace("{fish}",speciesLabel(c.species)))}"><span class="photoGone">${t("photoGone")}</span></button>`:""}
  <div class="catchSpotRow"><button type="button" class="catchSpotBtn" data-addphoto="${esc(c.id)}">${t(has?"photoChange":"photoAdd")}</button>${has?`<button type="button" class="catchSpotBtn" data-sharephoto="${esc(c.id)}">${t("photoShare")}</button>`:""}</div>`;
}
function catchFormPhoto(tr){
 const p=photoPending&&photoPending.trip===tr.id?photoPending:null;
 return `<div class="formPhoto">${p?`<img src="${esc(p.url)}" alt="${t("photoChosen")}">`:""}<button type="button" id="formPhotoBtn" class="formPhotoBtn">${t(p?"photoChange":"photoAddForm")}</button>${p?`<button type="button" id="formPhotoDrop" class="formPhotoBtn">${t("photoRemove")}</button>`:""}</div>`;
}
/* Redraw the trip, keeping whatever is half typed in the catch form. */
function photoRedraw(trip){
 if(tripTabFor!==trip.id||tripTab!=="catches"||$("tripSheet").classList.contains("hidden"))return;
 const ids=["catchSpecies","catchSpeciesOther","catchSize","catchWeight","catchDisposition","catchNotes"],keep={};
 ids.forEach(i=>{const e=$(i);if(e)keep[i]=e.value});
 openTrip(trip.id);
 ids.forEach(i=>{const e=$(i);if(e&&keep[i]!=null)e.value=keep[i]});
 const sel=$("catchSpecies"),other=$("catchSpeciesOther");
 if(sel&&other)other.classList.toggle("hidden",sel.value!=="__other");
}
function wireFormPhoto(trip){
 const draw=()=>{const box=document.querySelector("#tripDetail .formPhoto");if(box){box.outerHTML=catchFormPhoto(trip);wireFormPhoto(trip)}};
 const add=$("formPhotoBtn"),drop=$("formPhotoDrop");
 if(add)add.onclick=async()=>{
  const blob=await photoChoose();if(!blob)return;
  photoPendingClear();photoPending={trip:trip.id,blob,url:URL.createObjectURL(blob)};draw();
 };
 if(drop)drop.onclick=()=>{photoPendingClear();draw()};
}
/* The fish is saved first and the photo joins it: a photo that will not
   save must never cost the catch. */
function catchPhotoAfterAdd(trip,c){
 const p=photoPending;if(!p||p.trip!==trip.id)return;
 photoPending=null;
 const id=photoNewId();
 photoPut(id,p.blob).then(()=>{
  if(trip.catches.includes(c)){c.photo=id;saveTrips()}else photoDel(id);
 },()=>toast(t("photoSaveFail"))).then(()=>{URL.revokeObjectURL(p.url);photoRedraw(trip)});
}
function wireCatchPhotos(trip){
 const root=$("tripDetail"),find=id=>trip.catches.find(x=>String(x.id)===id);
 photoFill(root);
 root.querySelectorAll("[data-addphoto]").forEach(b=>b.onclick=async()=>{
  const c=find(b.dataset.addphoto);if(!c)return;
  const blob=await photoChoose();if(!blob)return;
  const id=photoNewId(),old=c.photo;
  try{await photoPut(id,blob)}catch(e){return toast(t("photoSaveFail"))}
  if(!trip.catches.includes(c))return photoDel(id);
  c.photo=id;saveTrips();if(old)photoDel(old);
  photoRedraw(trip);toast(t("photoSaved"));
 });
 root.querySelectorAll("[data-sharephoto]").forEach(b=>b.onclick=()=>{const c=find(b.dataset.sharephoto);if(c)photoShareOpen(trip,c)});
 wireFormPhoto(trip);
}

/* ---- the picture a friend gets ---- */
function photoTitle(c){const len=lenOut(c.lenCm);return speciesLabel(c.species)+(len!=null?", "+num1(len)+" "+lenUnit():"")}
function photoSub(trip,c,withLake){
 const d=new Date(c.time).toLocaleDateString(appLang==="fr"?"fr-CA":"en-CA",{year:"numeric",month:"long",day:"numeric"});
 return withLake&&trip.lakeName?d+" \u2022 "+trip.lakeName:d;
}
/* The photo over a navy band: fish and length, the date, the app's name.
   The lake is named only when asked for. */
async function photoCard(trip,c,withLake){
 const blob=await photoGet(c.photo);if(!blob)return null;
 const src=URL.createObjectURL(blob);
 try{
  const img=await photoLoad(src),W=1080,band=262,ph=Math.round(Math.min(W*img.naturalHeight/img.naturalWidth,1350));
  const cv=document.createElement("canvas");cv.width=W;cv.height=ph+band;
  const g=cv.getContext("2d"),sh=Math.min(img.naturalHeight,img.naturalWidth*ph/W);
  g.drawImage(img,0,(img.naturalHeight-sh)/2,img.naturalWidth,sh,0,0,W,ph);
  g.fillStyle="#13263C";g.fillRect(0,ph,W,band);
  const sans="-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif";
  const line=(text,y,weight,family,size,color)=>{
   let s=size;g.font=`${weight} ${s}px ${family}`;
   while(g.measureText(text).width>W-96&&s>22){s-=2;g.font=`${weight} ${s}px ${family}`}
   g.fillStyle=color;g.fillText(text,48,y);
  };
  line(photoTitle(c),ph+88,700,"'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif",58,"#fff");
  line(photoSub(trip,c,withLake),ph+148,500,sans,36,"#C6D8E8");
  line(PHOTO_BRAND,ph+214,800,sans,36,"#8AD720");
  return await photoCanvasBlob(cv);
 }catch(e){return null}
 finally{URL.revokeObjectURL(src)}
}
async function photoSend(blob){
 const name="catch.jpg",br=nativeBridge("shareImage");
 if(br){try{br.postMessage({filename:name,data:await photoB64(blob)});return}catch(e){}}
 try{
  const file=new File([blob],name,{type:"image/jpeg"});
  if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file]});return}
 }catch(e){if(e&&e.name==="AbortError")return}
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast(t("photoDownloaded"));
}
function photoShareOpen(trip,c){
 const box=document.createElement("div");
 box.className="onboarding photoShare";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label",t("photoFriend"));
 box.innerHTML=`<div class="onboardCard"><h2>${t("photoFriend")}</h2>
  <div class="photoPrev"><img alt="${esc(photoTitle(c))}"><p>${t("photoGone")}</p></div>
  <label class="photoLake"><input type="checkbox" id="photoLakeBox"><span>${t("photoLake")}</span></label>
  <p class="planNote">${t("photoLakeNote")}</p>
  <button type="button" class="planGo" id="photoSend" disabled>${t("photoShare")}</button>
  <button type="button" class="planLight wide" id="photoClose">${t("photoDone")}</button>
  <button type="button" class="photoRemove" id="photoRemove">${t("photoRemove")}</button></div>`;
 const q=s=>box.querySelector(s),back=document.activeElement;
 let cur=null,url="",turn=0,armed=false;
 const close=()=>{if(url)URL.revokeObjectURL(url);box.remove();if(back&&back.isConnected&&back.focus)back.focus({preventScroll:true})};
 const draw=async()=>{
  const mine=++turn,b=await photoCard(trip,c,q("#photoLakeBox").checked);
  if(mine!==turn||!box.isConnected)return;
  if(url)URL.revokeObjectURL(url);
  cur=b;url=b?URL.createObjectURL(b):"";
  q(".photoPrev").classList.toggle("missing",!b);
  if(b)q(".photoPrev img").src=url;
  q("#photoSend").disabled=!b;
 };
 q("#photoLakeBox").onchange=draw;
 q("#photoSend").onclick=()=>{if(cur)photoSend(cur)};
 q("#photoClose").onclick=close;
 q("#photoRemove").onclick=()=>{
  if(!armed){armed=true;q("#photoRemove").textContent=t("photoRemoveSure");return}
  photoDel(c.photo);delete c.photo;saveTrips();close();photoRedraw(trip);toast(t("photoRemoved"));
 };
 box.onclick=e=>{if(e.target===box)close()};
 box.onkeydown=e=>{if(e.key==="Escape")close()};
 document.body.appendChild(box);q("#photoClose").focus();draw();
}

/* ---- in the backup ---- */
function photoIdsInUse(){
 const s=new Set();
 trips.forEach(tr=>(tr.catches||[]).forEach(c=>{if(c&&c.photo&&PHOTO_ID.test(String(c.photo)))s.add(String(c.photo))}));
 return [...s];
}
async function photosForBackup(){
 const out={};
 for(const id of photoIdsInUse()){const b=await photoGet(id);if(b)try{out[id]=await photoB64(b)}catch(e){}}
 return out;
}
/* After a restore the logbook is the backup's, so its photos are put back
   and any that no catch points at any more are removed. This is the only
   place photos are removed in bulk. */
async function photosAfterRestore(d){
 const got=d&&d.photos&&typeof d.photos==="object"&&!Array.isArray(d.photos)?d.photos:{};
 for(const id of Object.keys(got)){
  if(!PHOTO_ID.test(id)||typeof got[id]!=="string")continue;
  try{await photoPut(id,photoFromB64(got[id]))}catch(e){}
 }
 const keep=photoIdsInUse(),br=nativeBridge("photoStore");
 if(br){try{br.postMessage({op:"prune",keep})}catch(e){}}
 else try{
  const keys=await photoIdb("readonly",s=>s.getAllKeys());
  for(const k of keys)if(!keep.includes(String(k)))await photoIdb("readwrite",s=>s.delete(k));
 }catch(e){}
 [...photoUrls.keys()].forEach(photoForgetUrl);
 const open=trips.find(x=>x.id===tripTabFor);if(open)photoRedraw(open);
}

/* Which tab the trip sheet opens on. Reset per trip rather than kept globally:
   opening a different trip should start at its catches. */
let tripTab="catches", tripTabFor=null;

/* Which catch is being edited, and which is one tap from deletion. Both reset
   when the trip changes or the tab changes: an edit you walked away from
   should not still be open when you come back, and a half-confirmed delete
   should certainly not be. */
let editingCatchId=null, confirmDeleteId=null;
/* Which trip is one tap from deletion, in the sheet and in the list. A trip
   is a season of someone's fishing; it does not go on a single tap. */
let confirmTripId=null;
function clearCatchState(){editingCatchId=null;confirmDeleteId=null}

function deleteTrip(id){
 photoForget((trips.find(x=>x.id===id)||{}).catches);
 trips=trips.filter(x=>x.id!==id);
 saveTrips();
 confirmTripId=null;
 if(tripTabFor===id){tripTabFor=null;clearCatchState()}
 $("tripSheet").classList.add("hidden");
 if(currentView==="trips")renderTrips();
 toast(t("tripDeleted"));
}

/* Species the angler could plausibly log here: what the lake is stocked with,
   plus what surveys actually recorded, minus the forage species that are in
   the data but that nobody is catching on a rod. If that comes to nothing the
   picker is not shown at all — a blank dropdown would imply the lake holds no
   fish, which is not what "no data" means. */
function catchSpeciesOptions(tr){
 const l=tripLake(tr);if(!l)return [];
 const set=new Set([...(l.species||[]),...anglerSpecies(l.present||[])]);
 (tr.catches||[]).forEach(c=>{if(c.species)set.add(c.species)});
 return [...set].filter(Boolean).sort((a,b)=>a.localeCompare(b));
}

/* ---- Catches and spots, joined --------------------------------------------
   A logged catch that recorded GPS already knows where the fish was. Turning
   that into a marked spot is the one step the angler would otherwise redo by
   hand on the map, so it is a single button on the catch row. The spot is
   keyed to the trip's own lake, so it lands in that lake's My Spots panel and
   in the master Spots screen at once.
   The link is kept on the catch (c.spotId), so the row can show "Marked" and
   stop offering to make a second copy of the same fish. */
function catchSpotMarkup(c,trip){
 const lk=String(trip.lakeKey||"");
 const existing=c.spotId&&getSpots(lk).some(x=>x.id===c.spotId);
 if(existing)return `<span class="catchSpotDone" style="display:inline;font-size:12px;font-weight:800;color:#27AE60;margin:0">${t("catchMarked")}</span>`;
 return `<button type="button" class="catchSpotBtn" style="width:auto;height:auto;border:1px solid #CBD5E0;background:#fff;border-radius:9px;padding:6px 11px;font:inherit;font-weight:800;font-size:12px;color:#13263C;white-space:nowrap;line-height:1.2;display:inline-block" data-spotfromcatch="${esc(c.id)}" data-triplake="${esc(lk)}">${t("saveCatchAsSpot")}</button>`;
}
function viewCatchOnMap(tripId,catchId){
 const trip=trips.find(x=>String(x.id)===String(tripId));if(!trip)return;
 const c=(trip.catches||[]).find(x=>String(x.id)===String(catchId));
 if(!c||!c.location)return;
 const lake=tripLake(trip);if(!lake)return;
 /* Trips live in their own sheet, stacked over the lake sheet. Without this
    line the lake opened invisibly underneath it -- "nothing happens". */
 $("tripSheet").classList.add("hidden");
 /* Open the lake sheet, then steer its map to the fish once the sheet's map
    has had its moment to size itself -- the same settling delay the sheet
    itself uses. A brief ring marks the point so the eye lands right. */
 detail(lake);
 setTimeout(()=>{
  try{
   if(!detailMap)return;
   detailMap.setView([c.location.lat,c.location.lon],15,{animate:true});
   const ring=L.circleMarker([c.location.lat,c.location.lon],
    {radius:14,color:"#E74C3C",weight:3,fillOpacity:0,interactive:false}).addTo(detailMap);
   setTimeout(()=>{try{detailMap.removeLayer(ring)}catch(_){}},4000);
  }catch(_){}
 },350);
}
function spotFromCatch(tripId,catchId){
 const trip=trips.find(x=>String(x.id)===String(tripId));if(!trip)return;
 const c=(trip.catches||[]).find(x=>String(x.id)===String(catchId));
 if(!c||!c.location)return;
 const lk=String(trip.lakeKey||"");
 if(!lk)return;
 const when=new Date(c.time).toLocaleDateString(appLang==="fr"?"fr-CA":"en-CA",{month:"short",day:"numeric"});
 const spots=getSpots(lk);
 if(spots.length>=50){toast(t("spotsFull"));return}
 /* Red and a fish: the colour and symbol a caught fish should carry, so a
    season of catches reads as one category on the map without extra taps. */
 const sp={id:"s"+Date.now(),lat:Number(c.location.lat.toFixed(6)),lon:Number(c.location.lon.toFixed(6)),
           name:(c.species+" \u00b7 "+when).slice(0,50),color:"red",icon:"fish",ts:Date.now()};
 spots.unshift(sp);setSpots(lk,spots);
 const shown=getShownSpots(lk);if(shown.indexOf(sp.id)===-1)shown.push(sp.id);
 setShownSpots(lk,shown);
 c.spotId=sp.id;saveTrips();
 redrawSpots();
 openTrip(trip.id);
 toast(t("catchMarkedToast"));
}

function catchRowMarkup(c,active,trip){
 const len=lenOut(c.lenCm), wt=wtOut(c.wtKg);
 const bits=[];
 if(len!=null)bits.push(`${num1(len)} ${lenUnit()}`);
 if(wt!=null)bits.push(`${num1(wt)} ${wtUnit()}`);
 const disp=c.disposition==="Kept"?t("kept"):t("released");
 const when=new Date(c.time).toLocaleTimeString(appLang==="fr"?"fr-CA":"en-CA",{hour:"numeric",minute:"2-digit"});
 /* Deleting is two taps, not one. This gets used with cold wet hands in a
    moving boat, and a catch log is not something you can get back. */
 const confirming=confirmDeleteId===c.id;
 return `<div class="catchrow${confirming?" confirming":""}${editingCatchId===c.id?" editing":""}"><div><b>${esc(c.species)}</b>
  <span>${when} • ${esc(disp)}</span>
  ${bits.length?`<span>${esc(bits.join(" • "))}</span>`:""}
  ${c.notes?`<span class="catchNote">${esc(c.notes)}</span>`:""}
  ${c.edited?`<span class="catchNote">${t("editedMark")}</span>`:""}
  ${c.disposition==="Kept"?`<span>🍽️ ${t("checkEatingAdvice")}</span>`:""}
  ${confirming?`<div class="confirmRow"><span class="confirmAsk">${t("deleteCatchAsk")}</span>
    <button data-confirmdel="${esc(c.id)}" class="dangerBtn" style="width:auto;height:auto;border:1px solid #E4B6B0;background:#C0392B;border-radius:9px;padding:7px 14px;font:inherit;font-weight:800;font-size:13px;color:#fff;white-space:nowrap;line-height:1.2">${t("delete")}</button>
    <button data-canceldel="${esc(c.id)}" class="secondaryAction" style="width:auto;height:auto;border:1px solid #CBD5E0;background:#fff;border-radius:9px;padding:7px 14px;font:inherit;font-weight:800;font-size:13px;color:#13263C;white-space:nowrap;line-height:1.2">${t("cancel")}</button></div>`:""}${catchPhotoMarkup(c)}</div>
  ${c.location&&trip?`<div class="catchSpotRow" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:7px"><button type="button" class="catchSpotBtn" style="width:auto;height:auto;border:1px solid #CBD5E0;background:#fff;border-radius:9px;padding:6px 11px;font:inherit;font-weight:800;font-size:12px;color:#13263C;white-space:nowrap;line-height:1.2;display:inline-block" data-viewcatch="${esc(c.id)}">${t("viewOnMap")}</button>${catchSpotMarkup(c,trip)}</div>`:`<div class="catchSpotRow" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:7px"><span class="catchNoLoc" style="display:inline;font-size:11.5px;color:#5B6B7C;margin:0">${t("noCatchLocation")}</span></div>`}
  ${active&&!confirming?`<div class="rowActions">
   <button data-editcatch="${esc(c.id)}" aria-label="${t("editCatch")}" title="${t("editCatch")}">✎</button>
   <button data-delcatch="${esc(c.id)}" aria-label="${t("deleteCatch")}" title="${t("deleteCatch")}">×</button>
  </div>`:""}</div>`;
}

function catchFormMarkup(tr){
 /* One form, two jobs. Editing prefills it and retitles the button rather
    than opening a second form somewhere else, so there is only ever one place
    in this sheet where a fish gets described. */
 const editing=editingCatchId?tr.catches.find(c=>c.id===editingCatchId):null;
 const opts=catchSpeciesOptions(tr);
 const known=editing&&opts.includes(editing.species);
 const selVal=editing?(known?editing.species:"__other"):"";
 const otherVal=editing&&!known?editing.species:"";
 const picker=opts.length
  ? `<select id="catchSpecies" aria-label="${t("catchSpeciesLabel")}">
      <option value=""${selVal===""?" selected":""}>${t("choooseSpecies")}</option>
      ${opts.map(s=>`<option value="${esc(s)}"${selVal===s?" selected":""}>${esc(s)}</option>`).join("")}
      <option value="__other"${selVal==="__other"?" selected":""}>${t("otherSpecies")}</option>
     </select>
     <input id="catchSpeciesOther"${selVal==="__other"?"":' class="hidden"'} value="${esc(otherVal)}" placeholder="${t("catchSpeciesPh")}" aria-label="${t("catchSpeciesLabel")}">`
  : `<p class="setNote">${t("noSpeciesListNote")}</p>
     <input id="catchSpeciesOther" value="${esc(editing?editing.species:"")}" placeholder="${t("catchSpeciesPh")}" aria-label="${t("catchSpeciesLabel")}">`;
 const lenV=editing?num1(lenOut(editing.lenCm)):"";
 const wtV=editing?num1(wtOut(editing.wtKg)):"";
 const kept=editing&&editing.disposition==="Kept";
 return `<div class="catchform${editing?" editingForm":""}">
  ${editing?`<div class="formHead"><b>${t("editingCatch")}</b><button id="cancelEdit" class="secondaryAction">${t("cancel")}</button></div>`:""}
  ${picker}
  <div class="formrow">
   <label class="fieldLabel">${t("length")} (${lenUnit()})<input id="catchSize" type="number" inputmode="decimal" min="0" step="0.1" value="${lenV}" placeholder="${lenUnit()}"></label>
   <label class="fieldLabel">${t("weight")} (${wtUnit()})<input id="catchWeight" type="number" inputmode="decimal" min="0" step="0.01" value="${wtV}" placeholder="${wtUnit()}"></label>
  </div>
  <select id="catchDisposition" aria-label="${t("disposition")}">
   <option value="Released"${kept?"":" selected"}>${t("released")}</option>
   <option value="Kept"${kept?" selected":""}>${t("kept")}</option>
  </select>
  <textarea id="catchNotes" placeholder="${t("catchNotesPh")}">${esc(editing&&editing.notes?editing.notes:"")}</textarea>
  ${editing?"":`<label class="checkline"><input id="catchLocation" type="checkbox"${localStorage.getItem("sksl-catch-gps")==="0"?"":" checked"}> ${t("saveCatchLocation")}</label>`}
  ${editing?"":catchFormPhoto(tr)}
  <button id="addCatch">${editing?t("saveCatch"):t("addCatch")}</button>
 </div>`;
}

function checklistMarkup(tr){
 const list=tr.checklist||[];
 const done=list.filter(i=>i.done).length;
 /* An ended trip locked its catch log and made its notes read-only, but left
    the checklist fully editable — you could still tick "bring the net" for a
    trip you got home from. Locked now, for the same reason and in the same
    way as the rest of the sheet. */
 const locked=!!tr.ended;
 return `<div class="checklistHead"><h3>${t("checklist")}</h3><span class="pill">${done}/${list.length}</span></div>
 <p class="setNote">${t("checklistNote")}</p>
 <div class="checklist">${list.map(i=>`<label class="checkItem${i.done?" done":""}">
   <input type="checkbox" data-chk="${esc(i.id)}"${i.done?" checked":""}${locked?" disabled":""}>
   <span>${esc(checklistLabel(i))}</span>
   ${i.key||locked?"":`<button data-delchk="${esc(i.id)}" aria-label="${t("removeItem")}">×</button>`}
  </label>`).join("")}</div>
 ${locked?`<p class="setNote">${t("checklistLocked")}</p>`:`<div class="formrow addItemRow">
  <input id="newChkItem" placeholder="${t("addItemPh")}" aria-label="${t("addItemPh")}">
  <button id="addChkItem" class="secondaryAction">${t("addItem")}</button>
 </div>
 <button id="resetChk" class="secondaryAction wide">${t("uncheckAll")}</button>`}`;
}

function openTrip(id){
 const trip=trips.find(x=>x.id===id);if(!trip)return;
 if(!Array.isArray(trip.checklist))trip.checklist=defaultChecklist();
 const l=tripLake(trip),active=!trip.ended;
 if(tripTabFor!==id){tripTab="catches";tripTabFor=id;clearCatchState();confirmTripId=null}
 const tab=tripTab;

 const head=`<h2>🎣 ${esc(trip.lakeName)}</h2>
 <div class="tripmeta">${new Date(trip.started).toLocaleString(appLang==="fr"?"fr-CA":"en-CA")} • ${active?t("activeTrip"):t("completedTrip")}</div>
 ${l?`<div class="lakeSnapshot"><b>${t("lakeSnapshot")}</b>
   ${l.stocked&&(l.species||[]).length
     ?`<span>${t("stockedWith")}: ${esc(l.species.join(", "))}</span>
       <span>${t("latestStocking")}: ${esc(l.latestYear||"—")}</span>`
     :`<span>${t("notStocked")}</span>`}
   ${l.observedSpecies&&l.observedSpecies.length?`<span>${t("observed")}: ${esc(l.observedSpecies.map(s=>s.species).join(", "))}</span>`:""}</div>`:""}
 <a class="zoneAction" target="_blank" rel="noopener" href="${SK_ANGLERS_GUIDE}">${t("regsOpenGuide")}</a>
 <div class="tripTabs" role="tablist" aria-label="${t("tripSections")}">
  <button type="button" role="tab" data-triptab="catches" class="${tab==="catches"?"on":""}">${t("catchLog")} (${trip.catches.length})</button>
  <button type="button" role="tab" data-triptab="checklist" class="${tab==="checklist"?"on":""}">${t("checklist")}</button>
  <button type="button" role="tab" data-triptab="notes" class="${tab==="notes"?"on":""}">${t("notes")}</button>
 </div>`;

 let body="";
 if(tab==="catches"){
  /* Units live in Settings too, but the moment you want them is standing over
     a fish with a tape in your hand, not three sheets away. Same setting,
     second door. */
  const u=currentUnits();
  body=`<div class="segmented unitToggle" role="group" aria-label="${t("units")}">
    <button type="button" data-tripunits="metric" class="${u==="metric"?"on":""}">${t("unitCm")} / ${t("unitKg")}</button>
    <button type="button" data-tripunits="imperial" class="${u==="imperial"?"on":""}">${t("unitIn")} / ${t("unitLb")}</button>
   </div>
   <div class="catchlist">${trip.catches.length?trip.catches.map(c=>catchRowMarkup(c,active,trip)).join(""):`<div class="historynote">${t("noCatchesYet")}</div>`}</div>
   ${active?catchFormMarkup(trip):`<p class="setNote">${t("tripEndedNote")}</p>`}`;
 }else if(tab==="checklist"){
  body=checklistMarkup(trip);
 }else{
  body=`<h3>${t("notes")}</h3>
   <textarea id="tripNotes" class="tripnotes" placeholder="${t("tripNotesPh")}"${active?"":" readonly"}>${esc(trip.notes||"")}</textarea>
   ${active?`<button id="saveTripNotes" class="secondaryAction wide">${t("saveTripNotes")}</button>`:""}`;
 }

 const confirmingTrip=confirmTripId===id;
 const foot=`${active?`<button id="endTrip" class="endTrip">${t("endTrip")}</button>`:""}
  ${confirmingTrip
   ?`<div class="confirmRow tripConfirm"><span class="confirmAsk">${t("deleteTripAsk")}</span>
      <button id="confirmTripDel" class="dangerBtn">${t("delete")}</button>
      <button id="cancelTripDel" class="secondaryAction">${t("cancel")}</button></div>`
   :`<button id="deleteTrip" class="deleteTrip">${t("deleteTrip")}</button>`}`;
 $("tripDetail").innerHTML=head+body+foot;
 $("tripSheet").classList.remove("hidden");

 document.querySelectorAll("[data-triptab]").forEach(b=>b.onclick=()=>{tripTab=b.dataset.triptab;clearCatchState();openTrip(id)});

 if(tab==="catches"){
  document.querySelectorAll("[data-tripunits]").forEach(b=>b.onclick=()=>{setUnits(b.dataset.tripunits);openTrip(id)});
  // First tap arms the delete, second one commits it.
  document.querySelectorAll("[data-delcatch]").forEach(b=>b.onclick=()=>{
   confirmDeleteId=Number(b.dataset.delcatch);editingCatchId=null;openTrip(id);
  });
  document.querySelectorAll("[data-canceldel]").forEach(b=>b.onclick=()=>{confirmDeleteId=null;openTrip(id)});
  document.querySelectorAll("[data-confirmdel]").forEach(b=>b.onclick=()=>{
   photoForget(trip.catches.filter(c=>c.id===Number(b.dataset.confirmdel)));
   trip.catches=trip.catches.filter(c=>c.id!==Number(b.dataset.confirmdel));
   confirmDeleteId=null;saveTrips();openTrip(id);toast(t("catchDeleted"));
  });
  document.querySelectorAll("[data-viewcatch]").forEach(b=>b.onclick=()=>{
   viewCatchOnMap(id,b.dataset.viewcatch);
  });
  document.querySelectorAll("[data-spotfromcatch]").forEach(b=>b.onclick=()=>{
   spotFromCatch(id,b.dataset.spotfromcatch);
  });
  document.querySelectorAll("[data-editcatch]").forEach(b=>b.onclick=()=>{
   editingCatchId=Number(b.dataset.editcatch);confirmDeleteId=null;openTrip(id);
   const f=$("catchSpecies")||$("catchSpeciesOther");if(f)f.scrollIntoView({behavior:"smooth",block:"center"});
  });
  const ce=$("cancelEdit");if(ce)ce.onclick=()=>{editingCatchId=null;openTrip(id)};
  const sel=$("catchSpecies"),other=$("catchSpeciesOther");
  if(sel&&other)sel.onchange=()=>{
   other.classList.toggle("hidden",sel.value!=="__other");
   if(sel.value==="__other")other.focus();
  };
  const ac=$("addCatch");if(ac)ac.onclick=()=>addCatch(id);
  wireCatchPhotos(trip);
 }else if(tab==="checklist"){
  document.querySelectorAll("[data-chk]").forEach(b=>b.onchange=()=>{
   const item=trip.checklist.find(i=>i.id===Number(b.dataset.chk));
   if(item){item.done=b.checked;saveTrips();openTrip(id)}
  });
  document.querySelectorAll("[data-delchk]").forEach(b=>b.onclick=e=>{
   e.preventDefault();
   trip.checklist=trip.checklist.filter(i=>i.id!==Number(b.dataset.delchk));saveTrips();openTrip(id);
  });
  const add=$("addChkItem"),inp=$("newChkItem");
  const addItem=()=>{
   const label=(inp.value||"").trim();if(!label)return;
   const nextId=trip.checklist.reduce((m,i)=>Math.max(m,i.id),0)+1;
   trip.checklist.push({id:nextId,label,done:false});saveTrips();openTrip(id);
  };
  if(add)add.onclick=addItem;
  if(inp)inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();addItem()}};
  const rc=$("resetChk");if(rc)rc.onclick=()=>{trip.checklist.forEach(i=>i.done=false);saveTrips();openTrip(id)};
 }else{
  const st=$("saveTripNotes");
  if(st)st.onclick=()=>{trip.notes=$("tripNotes").value;saveTrips();toast(t("notesSaved"))};
 }

 const dt=$("deleteTrip");if(dt)dt.onclick=()=>{confirmTripId=id;openTrip(id)};
 const ctd=$("cancelTripDel");if(ctd)ctd.onclick=()=>{confirmTripId=null;openTrip(id)};
 const cfd=$("confirmTripDel");if(cfd)cfd.onclick=()=>deleteTrip(id);

 const et=$("endTrip");
 if(et)et.onclick=()=>{
  const ta=$("tripNotes");if(ta)trip.notes=ta.value;
  trip.ended=new Date().toISOString();saveTrips();openTrip(id);
 };
}

function addCatch(id){
 const trip=trips.find(x=>x.id===id);if(!trip)return;
 const sel=$("catchSpecies"),other=$("catchSpeciesOther");
 let species="";
 if(sel&&sel.value&&sel.value!=="__other")species=sel.value;
 else if(other)species=(other.value||"").trim();
 if(!species)return toast(t("enterSpecies"));
 const lenCm=lenIn($("catchSize").value), wtKg=wtIn($("catchWeight").value);
 const disposition=$("catchDisposition").value;
 const notes=($("catchNotes").value||"").trim();

 /* Editing keeps the original id, timestamp and saved location: it is the
    same fish, corrected. Only the description changes, plus a marker so the
    log does not quietly claim to be what was first written down. */
 if(editingCatchId){
  const c=trip.catches.find(x=>x.id===editingCatchId);
  if(c){
   Object.assign(c,{species,lenCm,wtKg,disposition,notes,edited:new Date().toISOString()});
   saveTrips();
  }
  editingCatchId=null;openTrip(id);toast(t("catchUpdated"));
  return;
 }

 const finish=(loc)=>{
  trip.catches.unshift({id:Date.now(),species,lenCm,wtKg,disposition,notes,
   time:new Date().toISOString(),location:loc});
  saveTrips();catchPhotoAfterAdd(trip,trip.catches[0]);openTrip(id);
  maybeAskForReview();
 };
 const gps=$("catchLocation");
 if(gps)try{localStorage.setItem("sksl-catch-gps",gps.checked?"1":"0")}catch(_){}
 const native=nativeBridge("requestLocation");
 if(gps&&gps.checked&&native){
  /* eight seconds, then the catch is saved without it: never lose the fish */
  let done=false;
  const once=loc=>{if(done)return;done=true;clearTimeout(timer);finish(loc);if(!loc)toast(t("catchNoLoc"))};
  const timer=setTimeout(()=>once(null),8000);
  nativeLocate(r=>once(r.ok?{lat:r.lat,lon:r.lon}:null));
 }else if(gps&&gps.checked&&navigator.geolocation)
  navigator.geolocation.getCurrentPosition(p=>finish({lat:p.coords.latitude,lon:p.coords.longitude}),()=>{finish(null);toast(t("catchNoLoc"))},{timeout:8000});
 else finish(null);
}

const REVIEW_SHEETS_NEEDED=8, REVIEW_DAYS_NEEDED=3;

function noteLakeSheetOpened(){
 try{
  if(localStorage.getItem("sksl-review-asked")==="1")return;
  const n=(parseInt(localStorage.getItem("sksl-review-sheets"),10)||0)+1;
  localStorage.setItem("sksl-review-sheets",String(n));
  /* The phone's own calendar day. toISOString() is UTC, which rolls over in
     the early evening in Manitoba and counted one evening as two days. */
  const now=new Date(),p2=n=>String(n).padStart(2,"0");
  const today=now.getFullYear()+"-"+p2(now.getMonth()+1)+"-"+p2(now.getDate());
  let days=[];
  try{days=JSON.parse(localStorage.getItem("sksl-review-days")||"[]")}catch(e){days=[]}
  if(!Array.isArray(days))days=[];
  if(days.indexOf(today)<0){
   days.push(today);
   /* Only the count matters, so the list never needs to grow without limit. */
   days=days.slice(-REVIEW_DAYS_NEEDED);
   localStorage.setItem("sksl-review-days",JSON.stringify(days));
  }
 }catch(e){}
 maybeAskForReview();
}

function maybeAskForReview(){
 const bridge=nativeBridge("requestReview"); if(!bridge)return;
 let catches=0,sheets=0,days=0;
 try{
  if(localStorage.getItem("sksl-review-asked")==="1")return;
  catches=trips.reduce((n,tr)=>n+((tr.catches&&tr.catches.length)||0),0);
  sheets=parseInt(localStorage.getItem("sksl-review-sheets"),10)||0;
  let d=[];
  try{d=JSON.parse(localStorage.getItem("sksl-review-days")||"[]")}catch(e){d=[]}
  days=Array.isArray(d)?d.length:0;
 }catch(e){ return; }
 const earnedByCatches=catches>=3;
 const earnedByReading=sheets>=REVIEW_SHEETS_NEEDED&&days>=REVIEW_DAYS_NEEDED;
 if(!earnedByCatches&&!earnedByReading)return;
 try{ localStorage.setItem("sksl-review-asked","1");durableSoon(); }catch(e){}
 /* Let whatever triggered it finish rendering first: the prompt should land
    on a settled screen, not on top of a half-drawn sheet. */
 setTimeout(()=>{ try{ bridge.postMessage({}); }catch(e){} },1200);
}

/* ---- Plan a trip (v8l) -------------------------------------------------
   Dates, a starting point and a distance in; stocked lakes out, each with the
   nearest launch and somewhere to camp. A saved plan sits on the Trips tab
   and becomes an ordinary fishing trip on the day.
   Everything is worked out on the phone from the bundled files; only the
   forecast needs a signal. Distances are straight lines, like the rest of the
   app. "My location" is remembered as just that: the coordinates themselves
   are never written into a plan, so they are not in a backup either. */
const PLAN_KM=[25,50,100,200],PLAN_LAUNCH_KM=2,PLAN_CAMP_KM=20,PLAN_MAX_DAYS=14,PLAN_MAX_LAKES=5,PLAN_PAGE=10,PLAN_WX_DAYS=6;
const PLAN_CHEVRON=CAMP_CHEVRON;
let planForm=null,planStep="form",planFound=null,planShown=PLAN_PAGE,planFormOpen=false,planChkOpen=null,planCardOpen=null;
function planISO(d){const p=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())}
/* Noon, so a clock change never moves a day. */
function planDate(s){const a=String(s).split("-").map(Number);return new Date(a[0],a[1]-1,a[2],12)}
function planAdd(s,n){const d=planDate(s);d.setDate(d.getDate()+n);return planISO(d)}
function planGap(a,b){return Math.round((planDate(b)-planDate(a))/86400000)}
function planValid(p){
 const day=s=>typeof s==="string"&&/^\d{4}-\d\d-\d\d$/.test(s)&&planISO(planDate(s))===s;
 return !!(p&&typeof p==="object"&&p.id!=null&&day(p.start)&&day(p.end)&&p.start<=p.end&&planGap(p.start,p.end)<PLAN_MAX_DAYS&&Array.isArray(p.lakes)&&p.lakes.length&&p.lakes.every(x=>x&&typeof x==="object"&&x.key!=null));
}
function readPlans(){
 return storedJSON("sksl-plans",[]).filter(planValid).map(p=>Object.assign(p,{from:typeof p.from==="string"?p.from:"",checklist:Array.isArray(p.checklist)?p.checklist.filter(i=>i&&typeof i==="object"):defaultChecklist()}));
}
function savePlans(){storeSave("sksl-plans",JSON.stringify(plans));persistDurable()}
function planLocale(){return appLang==="fr"?"fr-CA":"en-CA"}
function planRange(a,b,year){
 const x=planDate(a),y=planDate(b),yr=year?{year:"numeric"}:{},f=(d,o)=>d.toLocaleDateString(planLocale(),o);
 if(a===b)return f(x,Object.assign({weekday:"short",month:"short",day:"numeric"},yr));
 if(x.getMonth()===y.getMonth()&&x.getFullYear()===y.getFullYear()){
  const m=f(x,{month:"short"}),tail=year?(appLang==="fr"?" ":", ")+y.getFullYear():"";
  return t("planRangeMonth").replace("{m}",m).replace("{a}",x.getDate()).replace("{b}",y.getDate())+tail;
 }
 const first=f(x,Object.assign({month:"short",day:"numeric"},x.getFullYear()!==y.getFullYear()?yr:{}));
 return t("planRange").replace("{a}",first).replace("{b}",f(y,Object.assign({month:"short",day:"numeric"},yr)));
}
function planStars(a,b){
 let out="";
 for(let s=a;s<=b;s=planAdd(s,1)){
  const d=planDate(s),n=solunarRating(d);
  out+=`<div class="planDay${n===4?" top":""}"><small>${esc(d.toLocaleDateString(planLocale(),{weekday:"short"}))}</small><b>${d.getDate()}</b>${solunarStars(n)}</div>`;
 }
 return `<div class="planDays">${out}</div>`;
}
/* Friday to Sunday, the next one that has not started. */
function planNewForm(){
 const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+((5-d.getDay()+7)%7||7));
 const start=planISO(d);
 return {id:null,from:"",start,end:planAdd(start,2),km:50,sp:"",launch:false,camp:false,picks:[]};
}
function planCentre(f){
 if(!f.from)return userLoc;
 const p=placeByName(f.from);return p?[p.lat,p.lon]:null;
}
function planNearest(list,lat,lon,km,keep){
 const dLat=km/111+0.02,dLon=km/(111*Math.cos(rad(lat)))+0.02;let best=null;
 for(const x of list){
  if(Math.abs(x.lat-lat)>dLat||Math.abs(x.lon-lon)>dLon||(keep&&!keep(x)))continue;
  const d=distance(lat,lon,x.lat,x.lon);
  if(d<=km&&(!best||d<best.km))best={x,km:d};
 }
 return best;
}
function planLaunch(l){return planNearest(accessPoints,l.lat,l.lon,PLAN_LAUNCH_KM,a=>/^boat launch$/i.test(a.t||""))  /* Saskatchewan writes "Boat launch" */}
function planPark(l){return planNearest(parks,l.lat,l.lon,PLAN_CAMP_KM)}
function planCampground(l){return planNearest(nearbyStays,l.lat,l.lon,PLAN_CAMP_KM,s=>s.kind==="Campground"||s.kind==="RV / trailer park")}
function planLaunchName(a){return a.n&&a.n!=="Fishing access"&&a.n!==t("accPoint")?a.n:t("planLaunch")}
function planFind(f,c){
 const rc=recentlyStocked(),out=[];
 for(const l of rc.list){
  const km=distance(c[0],c[1],l.lat,l.lon);
  if(km>f.km)continue;
  const spp=recentSpeciesOf(l,rc.cutoff);
  if(f.sp&&!spp.includes(f.sp))continue;
  const launch=planLaunch(l);if(f.launch&&!launch)continue;
  const park=planPark(l),camp=park?null:planCampground(l);if(f.camp&&!park&&!camp)continue;
  const mine=l.records.filter(r=>!f.sp||r.Species===f.sp),year=Math.max(...mine.map(r=>Number(r.Stocking_Year)||0));
  const fish=mine.filter(r=>Number(r.Stocking_Year)===year).reduce((n,r)=>n+(Number(r.Number_of_Fish_Stocked)||0),0);
  out.push({l,km,dir:bearingLabel(c[0],c[1],l.lat,l.lon),spp:f.sp?[f.sp]:spp,year,fish,launch,park,camp});
 }
 return out.sort((a,b)=>a.km-b.km);
}
function planMapsUrl(x){return `https://www.google.com/maps/dir/?api=1&destination=${x.lat},${x.lon}`}

plans=readPlans();

/* ---- the form ---- */
function planFormMarkup(){
 const f=planForm,today=planISO(new Date()),sp=lakes.length?campSpeciesChoices():[];
 return `<section class="hero planHero" id="planHero"><h2>${t(f.id?"planChange":"planTitle")}</h2><p>${t("planSub")}</p>
  <label class="planField" for="planFrom"><span>${t("planFrom")}</span></label>
  <div class="planFromRow"><input type="search" id="planFrom" list="planTowns" enterkeyhint="done" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${t(userLoc?"planFromMe":"planFromPh")}" value="${esc(f.from)}"><button type="button" id="planMe">${t("myLocation")}</button></div>
  <datalist id="planTowns"></datalist>
  <div class="planTwo">
   <label class="planField"><span>${t("planStart")}</span><input type="date" id="planStart" min="${f.start<today?f.start:today}" value="${f.start}"></label>
   <label class="planField"><span>${t("planEnd")}</span><input type="date" id="planEnd" min="${f.start}" max="${planAdd(f.start,PLAN_MAX_DAYS-1)}" value="${f.end}"></label>
   <label class="planField"><span>${t("planFar")}</span><select id="planKm">${PLAN_KM.map(k=>`<option value="${k}"${k===f.km?" selected":""}>${k} km</option>`).join("")}</select></label>
   <label class="planField"><span>${t("planFish")}</span><select id="planSp"><option value="">${t("allSpecies")}</option>${sp.map(s=>`<option value="${esc(s)}"${s===f.sp?" selected":""}>${esc(speciesLabel(s))}</option>`).join("")}</select></label>
  </div>
  <label class="planTick"><input type="checkbox" id="planLaunchBox"${f.launch?" checked":""}><span>${t("planLaunchTick")}</span></label>
  <label class="planTick"><input type="checkbox" id="planCampBox"${f.camp?" checked":""}><span>${t("planCampTick")}</span></label>
  <button type="button" class="planGo" id="planGo">${t("planGo")}</button>
  ${f.id||plans.length?`<button type="button" class="planCancel" id="planCancel">${t("cancel")}</button>`:""}
 </section>`;
}
function wirePlanForm(){
 const f=planForm,from=$("planFrom");
 from.oninput=()=>{
  f.from=from.value.trim();
  const q=normName(from.value);
  $("planTowns").innerHTML=q.length<2?"":gazetteer.filter(p=>normName(p.name).startsWith(q)).sort((a,b)=>(b.pop||0)-(a.pop||0)).slice(0,6).map(p=>`<option value="${esc(p.name)}"></option>`).join("");
 };
 from.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();from.blur()}};
 $("planMe").onclick=()=>planLocate(()=>{f.from="";renderTrips();toast(t("planGotMe"))});
 /* An emptied date box goes back to the date it held. */
 $("planStart").onchange=e=>{
  const v=e.target.value;if(!v){e.target.value=f.start;return}
  const len=planGap(f.start,f.end);f.start=v;f.end=planAdd(v,len);
  $("planEnd").min=v;$("planEnd").max=planAdd(v,PLAN_MAX_DAYS-1);$("planEnd").value=f.end;
 };
 $("planEnd").onchange=e=>{if(!e.target.value){e.target.value=f.end;return}f.end=e.target.value};
 $("planKm").onchange=e=>{f.km=Number(e.target.value)};
 $("planSp").onchange=e=>{f.sp=e.target.value};
 $("planLaunchBox").onchange=e=>{f.launch=e.target.checked};
 $("planCampBox").onchange=e=>{f.camp=e.target.checked};
 $("planGo").onclick=planSearch;
 const c=$("planCancel");if(c)c.onclick=()=>{planForm=null;planFormOpen=false;renderTrips();window.scrollTo({top:0})};
}
/* The app's own way of finding the person; only the answer to "no position"
   differs, because the planner can take a town instead. */
function planLocate(done){
 if(!nativeBridge("requestLocation")&&!navigator.geolocation)return toast(t("planNoLoc"));
 locate(done,()=>{renderTrips();toast(t("planNoLoc"))});
}
function planSearch(){
 const f=planForm;
 if(!lakes.length||!accessLoaded||!parksLoaded||!nearbyLoaded)return toast(t("planWait"));
 if(f.end<planISO(new Date()))return toast(t("planPast"));
 if(f.end<f.start)return toast(t("planOrder"));
 if(planGap(f.start,f.end)>=PLAN_MAX_DAYS)return toast(t("planLong").replace("{n}",PLAN_MAX_DAYS));
 if(!f.from&&!userLoc)return planLocate(()=>planSearch());
 const c=planCentre(f);
 if(!c)return toast(t("planNoTown").replace("{q}",f.from));
 if(f.from)f.from=placeByName(f.from).name;
 planFound=planFind(f,c);planShown=PLAN_PAGE;planStep="lakes";
 renderTrips();window.scrollTo({top:0});
}

/* ---- the lakes that fit ---- */
function planLakeRow(x){
 const on=planForm.picks.some(p=>p.key===x.l.key),from=planForm.from;
 const spp=x.spp.slice(0,3).map(s=>esc(speciesLabel(s))).join(" • ")+(x.spp.length>3?` <span class="more">+${x.spp.length-3}</span>`:"");
 const camp=x.park?[parkFullName(x.park.x),x.park.km]:x.camp?[x.camp.x.name,x.camp.km]:null;
 return `<article class="record planLake"><div class="topline"><div><h4>${esc(x.l.name)}</h4><div class="species">${spp}</div></div><span class="pill">${x.year}</span></div>
  <div class="planFacts"><span>📍 ${esc((from?t("planOfTown").replace("{town}",from):t("planOfMe")).replace("{d}",kmLabel(x.km)+" "+x.dir))}</span>
  ${x.fish?`<span>🐟 ${t("planStocked").replace("{n}",num(x.fish)).replace("{y}",x.year)}</span>`:""}
  <span>🚤 ${x.launch?t("planLaunchKm").replace("{d}",kmLabel(x.launch.km)):t("planNoLaunch").replace("{n}",PLAN_LAUNCH_KM)}</span>
  <span>🏕️ ${camp?esc(camp[0])+", "+kmLabel(camp[1]):t("planNoCamp").replace("{n}",PLAN_CAMP_KM)}</span></div>
  <div class="planBtns"><button type="button" class="planLight" data-plansee="${esc(x.l.key)}">${t("planSee")}</button><button type="button" class="${on?"planOn":"planGreen"}" aria-pressed="${on}" data-planpick="${esc(x.l.key)}">${on?"✓ "+t("planIn"):t("planAddLake")}</button></div></article>`;
}
function planResultsMarkup(){
 const f=planForm,list=planFound,n=f.picks.length;
 /* picked in an earlier search and not in this one: still on the trip, so still shown */
 const away=f.picks.filter(p=>!list.some(x=>x.l.key===p.key));
 const where=(f.from?t("planNear").replace("{town}",f.from):t("planNearMe"));
 return `<button type="button" class="campBack" id="planBack">‹ ${t("planChange")}</button>
 <h2 class="planH">${esc(planRange(f.start,f.end)+where)}</h2>
 <p class="planNote">${t("planBest")}</p>${planStars(f.start,f.end)}<p class="planNote">${t("planMoon")}</p>
 <div class="sectiontitle"><h3>${t("planLakes")}</h3><span>${num(list.length)} ${t(list.length===1?"planLakeOne":"planLakeMany")}</span></div>
 <div class="results">${list.slice(0,planShown).map(planLakeRow).join("")||`<div class="record empty">${t("planNone")}</div>`}</div>
 ${list.length>planShown?`<button type="button" class="planLight wide" id="planMore">${t("planMore").replace("{n}",Math.min(PLAN_PAGE,list.length-planShown))}</button>`:""}
 <p class="planNote">${t("planLines").replace("{a}",PLAN_LAUNCH_KM).replace("{b}",PLAN_CAMP_KM)}</p>
 ${away.length?`<div class="planAway"><p class="planNote">${t("planAway")}</p>${away.map(p=>`<button type="button" class="planOn" data-plandrop="${esc(p.key)}">${esc(p.name)} ×</button>`).join("")}</div>`:""}
 ${n?`<div class="planBar"><button type="button" class="planGo" id="planSave">${t(n===1?"planSaveOne":"planSaveN").replace("{n}",n)}</button></div>`:""}`;
}
function wirePlanResults(){
 const f=planForm,el=$("planView");
 $("planBack").onclick=()=>{planStep="form";planFormOpen=true;renderTrips();window.scrollTo({top:0})};
 const m=$("planMore");if(m)m.onclick=()=>{planShown+=PLAN_PAGE;renderTrips()};
 el.querySelectorAll("[data-plansee]").forEach(b=>b.onclick=()=>{const l=lakeByKey(b.dataset.plansee);if(l)detail(l)});
 el.querySelectorAll("[data-planpick]").forEach(b=>b.onclick=()=>{
  const k=b.dataset.planpick,at=f.picks.findIndex(p=>String(p.key)===k);
  if(at>=0)f.picks.splice(at,1);
  else{
   if(f.picks.length>=PLAN_MAX_LAKES)return toast(t("planFull").replace("{n}",PLAN_MAX_LAKES));
   const l=lakeByKey(k);f.picks.push({key:l.key,name:l.name});
  }
  renderTrips();
  const again=[...el.querySelectorAll("[data-planpick]")].find(x=>x.dataset.planpick===k);if(again)again.focus({preventScroll:true});
 });
 el.querySelectorAll("[data-plandrop]").forEach(b=>b.onclick=()=>{f.picks=f.picks.filter(p=>String(p.key)!==b.dataset.plandrop);renderTrips()});
 const s=$("planSave");if(s)s.onclick=()=>{
  const old=plans.find(p=>p.id===f.id);
  const p={id:old?old.id:Date.now(),from:f.from,start:f.start,end:f.end,km:f.km,sp:f.sp,launch:f.launch,camp:f.camp,
   lakes:f.picks.slice(),checklist:old?old.checklist:defaultChecklist()};
  plans=plans.filter(x=>x!==old).concat(p);savePlans();
  planForm=null;planStep="form";planFound=null;planFormOpen=false;planCardOpen=p.id;
  renderTrips();window.scrollTo({top:0});toast(t("planSaved"));
 };
}

/* ---- a saved plan ---- */
function planRow(icon,title,sub,act){return `<div class="planRow"><div>${icon} <b>${title}</b>${sub?`<small>${sub}</small>`:""}</div>${act||""}</div>`}
function planLink(url,label,about){return `<a target="_blank" rel="noopener" href="${esc(url)}" aria-label="${esc(label+": "+about)}">${esc(label)}</a>`}
function planLakeBlock(p,x,today){
 const l=lakeByKey(x.key);
 if(!l)return `<div class="planLakeBlock"><h4>${esc(x.name||"")}</h4></div>`;
 const a=accessLoaded?planLaunch(l):null,k=parksLoaded?planPark(l):null,c=nearbyLoaded?planCampground(l):null;
 const open=trips.find(tr=>!tr.ended&&tr.lakeKey===l.key),dir=t("lakeCampDirections");
 return `<div class="planLakeBlock"><button type="button" class="planLakeName" data-plansee="${esc(l.key)}"><b>${esc(l.name)}</b>${PLAN_CHEVRON}</button>
  ${a?planRow("🚤",esc(planLaunchName(a.x)),[t("planLaunchKm").replace("{d}",kmLabel(a.km))].concat(accessFacts(a.x)).join(" • "),planLink(planMapsUrl(a.x),dir,planLaunchName(a.x))):""}
  ${k?planRow("🏕️",esc(parkFullName(k.x)),t("planFromLake").replace("{d}",kmLabel(k.km)),planLink(k.x.url||PARKS_HOME,t("planBooking"),parkFullName(k.x))):""}
  ${c?planRow("⛺",esc(c.x.name),t("planFromLake").replace("{d}",kmLabel(c.km)),planLink(planMapsUrl(c.x),dir,c.x.name)):""}
  ${planRow("📖",t("planRules"),t("planSeason"),planLink(SK_ANGLERS_GUIDE,t("planOpen"),t("planRules")))}
  ${today>=p.start&&today<=p.end?`<button type="button" class="planGo" data-planstart="${esc(p.id)}" data-lake="${esc(l.key)}">${t(open?"planOpenTrip":"planStartTrip")}</button>`:""}</div>`;
}
function planChecklist(p){
 const list=p.checklist,on=planChkOpen===p.id;
 return `<div class="planRow"><div>🎒 <b>${t("planBring")}</b><small>${t("planBringSub")}</small></div><button type="button" data-planchk="${esc(p.id)}" aria-expanded="${on}">${t("planOf").replace("{a}",list.filter(i=>i.done).length).replace("{b}",list.length)}</button></div>
 ${on?`<div class="checklist">${list.map(i=>`<label class="checkItem${i.done?" done":""}"><input type="checkbox" data-plantick="${esc(p.id)}" data-item="${esc(i.id)}"${i.done?" checked":""}><span>${esc(checklistLabel(i))}</span></label>`).join("")}</div>
 <div class="formrow addItemRow"><input id="planItem" placeholder="${t("addItemPh")}" aria-label="${t("addItemPh")}"><button type="button" id="planItemAdd" class="secondaryAction">${t("addItem")}</button></div>`:""}`;
}
function planCard(p,today){
 const wait=planGap(today,p.start),names=p.lakes.map(x=>esc(x.name||"")).join(" • ");
 const when=wait>1?t("planInDays").replace("{n}",num(wait)):wait===1?t("planTomorrow"):t("planNow");
 const head=`<div class="topline"><div><h4>${esc(planRange(p.start,p.end,true))}</h4><div class="species">${names}</div></div><span class="pill">${when}</span></div>`;
 if(planCardOpen!==p.id)return `<article class="record planCard shut">${head}<button type="button" class="planLight wide" data-planopen="${esc(p.id)}">${t("planOpenPlan")}</button></article>`;
 return `<article class="record planCard">${head}${planStars(p.start,p.end)}<p class="planNote">${t("planMoon")}</p>
  <div class="planWx" data-planwx="${esc(p.id)}">${planRow("🌤️",t("planWx"),wait>PLAN_WX_DAYS?t("planWxLater").replace("{n}",PLAN_WX_DAYS):t("planWxLoading"))}</div>
  ${p.lakes.map(x=>planLakeBlock(p,x,today)).join("")}
  ${planChecklist(p)}
  ${wait>0?`<p class="planSoon">${t("planSoon").replace("{d}",esc(planDate(p.start).toLocaleDateString(planLocale(),{month:"long",day:"numeric"})))}</p>`:""}
  <div class="planBtns"><button type="button" class="planLight" data-planedit="${esc(p.id)}">${t("planChange")}</button><button type="button" class="planLight" data-plansend="${esc(p.id)}">${t("planSend")}</button></div>
  <p class="planNote">${t("planOffline")}</p>
  <button type="button" class="deleteTripCard" data-plandel="${esc(p.id)}">${t("planDelete")}</button></article>`;
}
function planPastCard(p){
 return `<article class="record planCard shut"><div class="topline"><div><h4>${esc(planRange(p.start,p.end,true))}</h4><div class="species">${p.lakes.map(x=>esc(x.name||"")).join(" • ")}</div></div></div>
 <div class="planBtns"><button type="button" class="planLight" data-planagain="${esc(p.id)}">${t("planAgain")}</button><button type="button" class="planLight" data-plandel="${esc(p.id)}">${t("delete")}</button></div></article>`;
}
/* The trip's own days out of the forecast for its first lake. The saved copy
   shows first, so it is there without a signal too. */
function planWeatherMarkup(p,w,saved){
 const now=new Date();now.setHours(0,0,0,0);
 const days=w.days.filter(d=>{const s=planISO(new Date(d.at));return s>=p.start&&s<=p.end&&d.at>=+now});
 if(!days.length)return planRow("🌤️",t("planWx"),t("planWxNotYet"));
 const all=planGap(planISO(now)>p.start?planISO(now):p.start,p.end)+1;
 return `<div class="planRow"><div>🌤️ <b>${t("planWx")}</b><small>${t("wxFrom").replace("{town}",`<b>${esc(wxLang(w.town))}</b>`).replace("{km}",w.km)}${saved?" "+t("planWxSaved").replace("{when}",esc(wxWhen(w.got))):""}</small></div></div>
 ${days.map(d=>`<div class="wxDay"><b>${esc(new Date(d.at).toLocaleDateString(planLocale(),{weekday:"short"}))}</b><span class="wxIcon" role="img" aria-label="${esc(wxLang(d.text))}">${WX_ICONS[d.icon]||""}</span><span>${d.hi!==null?`<b>${wxTemp(d.hi)}</b> `:""}${d.lo!==null?`<span class="wxLow">${wxTemp(d.lo)}</span>`:""}</span><span class="wxPop">${wxPop(d.pop)}</span><span class="wxDayWind">${d.wind?esc(d.wind.s+" km/h"):""}</span></div>`).join("")}
 <p class="planNote">${days.length<all?t("planWxRest")+" ":""}${t("planWxSource")}</p>`;
}
function wirePlanWeather(p){
 const today=planISO(new Date());
 if(planGap(today,p.start)>PLAN_WX_DAYS)return;
 const l=lakeByKey(p.lakes[0].key);if(!l)return;
 const put=h=>{const el=document.querySelector(`[data-planwx="${esc(p.id)}"]`);if(el)el.innerHTML=h};
 const kept=wxSaved(l),fresh=kept&&Date.now()-kept.got<WX_FRESH;
 if(kept)put(planWeatherMarkup(p,kept,!fresh));
 if(fresh)return;
 if(p._wx&&Date.now()-p._wx<60000){if(!kept)put(planRow("🌤️",t("planWx"),t("planWxNone")));return}
 Object.defineProperty(p,"_wx",{value:Date.now(),writable:true,configurable:true,enumerable:false});
 weatherForLake(l).then(w=>put(planWeatherMarkup(p,w,false))).catch(()=>{if(!kept)put(planRow("🌤️",t("planWx"),t("planWxNone")))});
}
function planText(p){
 const out=[t("planTextTitle")+" "+planRange(p.start,p.end,true)];
 p.lakes.forEach(x=>{
  const l=lakeByKey(x.key);out.push("",x.name||"");if(!l)return;
  const a=planLaunch(l),k=planPark(l);
  if(a)out.push(planLaunchName(a.x)+": "+planMapsUrl(a.x));
  if(k)out.push(parkFullName(k.x)+", "+kmLabel(k.km));
  out.push(lakeShareUrl(l));
 });
 return out.join("\n");
}
async function sharePlan(p){
 const text=planText(p),native=nativeBridge("shareText");
 if(native){try{native.postMessage({text});return}catch(e){}}
 try{if(navigator.share){await navigator.share({text});return}}catch(e){if(e&&e.name==="AbortError")return}
 try{await navigator.clipboard.writeText(text);toast(t("shareCopied"))}catch(e){toast(t("shareFail"))}
}
/* A plan put back in the form. again: a new plan with fresh dates. */
function planEdit(p,again){
 const f=planNewForm();
 Object.assign(f,{from:p.from,km:PLAN_KM.includes(p.km)?p.km:50,sp:p.sp||"",launch:!!p.launch,camp:!!p.camp,picks:p.lakes.slice()});
 if(!again)Object.assign(f,{id:p.id,start:p.start,end:p.end});
 planForm=f;planFormOpen=true;planStep="form";renderTrips();window.scrollTo({top:0});
}
function wirePlanCards(root){
 const on=(k,fn)=>root.querySelectorAll(`[data-plan${k}]`).forEach(b=>{const p=plans.find(x=>String(x.id)===b.dataset["plan"+k]);if(p)b.onclick=()=>fn(p,b)});
 on("open",p=>{planCardOpen=p.id;renderTrips()});
 on("edit",p=>planEdit(p));on("again",p=>planEdit(p,true));on("send",p=>sharePlan(p));
 on("chk",p=>{planChkOpen=planChkOpen===p.id?null:p.id;renderTrips()});
 on("del",p=>askFirst(t("planDelAsk"),[planRange(p.start,p.end,true)],t("delete"),()=>{plans=plans.filter(x=>x!==p);savePlans();renderTrips();toast(t("planDeleted"))}));
 on("start",(p,b)=>{const l=lakeByKey(b.dataset.lake);if(!l)return;startTrip(l,p.checklist);renderTrips()});
 root.querySelectorAll("[data-plansee]").forEach(b=>b.onclick=()=>{const l=lakeByKey(b.dataset.plansee);if(l)detail(l)});
 root.querySelectorAll("[data-plantick]").forEach(b=>b.onchange=()=>{
  const p=plans.find(x=>String(x.id)===b.dataset.plantick),i=p&&p.checklist.find(x=>String(x.id)===b.dataset.item);
  if(!i)return;
  i.done=b.checked;savePlans();b.closest(".checkItem").classList.toggle("done",i.done);
  const n=root.querySelector(`[data-planchk="${esc(p.id)}"]`);if(n)n.textContent=t("planOf").replace("{a}",p.checklist.filter(x=>x.done).length).replace("{b}",p.checklist.length);
 });
 const add=$("planItemAdd"),inp=$("planItem");
 if(add){
  const go=()=>{const label=inp.value.trim(),p=plans.find(x=>x.id===planChkOpen);if(!label||!p)return;
   p.checklist.push({id:p.checklist.reduce((m,i)=>Math.max(m,Number(i.id)||0),0)+1,label,done:false});savePlans();renderTrips()};
  add.onclick=go;inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();go()}};
 }
}
function renderPlans(){
 const el=$("planView"),past=$("planPast"),today=planISO(new Date());
 document.body.classList.toggle("planPicking",planStep==="lakes");
 if(planStep==="lakes"){past.innerHTML="";el.innerHTML=planResultsMarkup();return wirePlanResults()}
 /* A redraw caused by data landing must not take the keyboard away. */
 if(el.contains(document.activeElement)&&document.activeElement.matches("#planFrom,#planItem,input[type=date]")&&document.activeElement.value)return;
 const next=plans.filter(p=>p.end>=today).sort((a,b)=>a.start.localeCompare(b.start)||a.id-b.id),old=plans.filter(p=>p.end<today).sort((a,b)=>b.start.localeCompare(a.start));
 if(next.length&&!next.some(p=>p.id===planCardOpen))planCardOpen=next[0].id;
 const form=planFormOpen||!next.length;
 if(form&&!planForm)planForm=planNewForm();
 el.innerHTML=(form?planFormMarkup():"")+(next.length&&!(form&&planForm.id)?`<div class="sectiontitle"><h3>${t(next.length===1?"planNext":"planNextMany")}</h3></div><div class="results">${next.map(p=>planCard(p,today)).join("")}</div>${form?"":`<button type="button" class="planLight wide" id="planAnother">${t("planAnother")}</button>`}`:"");
 past.innerHTML=old.length?`<div class="sectiontitle"><h3>${t("planPastTitle")}</h3><span>${old.length}</span></div><div class="results">${old.map(planPastCard).join("")}</div>`:"";
 if(form)wirePlanForm();
 wirePlanCards(el);wirePlanCards(past);
 const an=$("planAnother");if(an)an.onclick=()=>{planForm=planNewForm();planFormOpen=true;renderTrips();window.scrollTo({top:0})};
 const shown=next.find(p=>p.id===planCardOpen);if(shown&&!(form&&planForm.id))wirePlanWeather(shown);
}

function renderTrips(){
 renderPlans();
 $("listTitle").textContent=t("myFishingTrips");$("count").textContent=`${trips.length} ${t("tripsCount")}`;markerLayer.clearLayers();
 $("results").innerHTML=trips.length?trips.map(tr=>{
  const done=(tr.checklist||[]).filter(i=>i.done).length,total=(tr.checklist||[]).length;
  return `<article class="record tripcard" data-trip="${esc(tr.id)}"><div class="topline"><div>
   <h4>${esc(tr.lakeName)}</h4>
   <div class="species">${tr.ended?t("completedTrip"):t("activeTrip")}</div></div>
   <span class="pill">${tr.catches.length} ${tr.catches.length===1?t("catchOne"):t("catchMany")}</span></div>
   <div class="meta"><span>🎣 ${new Date(tr.started).toLocaleDateString(appLang==="fr"?"fr-CA":"en-CA")}</span>
   
   ${total&&!tr.ended?`<span>✅ ${done}/${total}</span>`:""}</div>
   ${confirmTripId===tr.id
    ?`<div class="confirmRow"><span class="confirmAsk">${t("deleteTripAsk")}</span>
       <button data-tripdelyes="${esc(tr.id)}" class="dangerBtn">${t("delete")}</button>
       <button data-tripdelno="${esc(tr.id)}" class="secondaryAction">${t("cancel")}</button></div>`
    :`<button data-tripdel="${esc(tr.id)}" class="deleteTripCard">${t("deleteTrip")}</button>`}
   </article>`;
 }).join(""):`<div class="record empty">${t("noTripsYet")}</div>`;
 /* The card opens the trip, so every control inside it has to stop the click
    reaching the card — otherwise arming a delete would open the sheet on top
    of the question it just asked. */
 document.querySelectorAll("[data-trip]").forEach(e=>e.onclick=(ev)=>{
  if(ev.target.closest("[data-tripdel],[data-tripdelyes],[data-tripdelno]"))return;
  openTrip(Number(e.dataset.trip));
 });
 document.querySelectorAll("[data-tripdel]").forEach(b=>b.onclick=(ev)=>{
  ev.stopPropagation();confirmTripId=Number(b.dataset.tripdel);renderTrips();
 });
 document.querySelectorAll("[data-tripdelno]").forEach(b=>b.onclick=(ev)=>{
  ev.stopPropagation();confirmTripId=null;renderTrips();
 });
 document.querySelectorAll("[data-tripdelyes]").forEach(b=>b.onclick=(ev)=>{
  ev.stopPropagation();deleteTrip(Number(b.dataset.tripdelyes));
 });
}

function locate(after,failed){
 const nativeLoc=nativeBridge("requestLocation");
 if(!nativeLoc&&!navigator.geolocation)return toast(t("noLocDevice"));
 $("count").textContent=t("findingLocation");

 if(nativeLoc){
  nativeLocate(r=>{
   if(r.ok)return onLocated({coords:{latitude:r.lat,longitude:r.lon}});
   onLocateFailed(r.reason==="denied");
  });
  return;
 }

 navigator.geolocation.getCurrentPosition(onLocated,()=>onLocateFailed(true),{enableHighAccuracy:true,timeout:10000});

 function onLocated(p){
  userLoc=[p.coords.latitude,p.coords.longitude];rememberLocation(userLoc[0],userLoc[1]);
  if(mapAvailable){
   if(userMarker)map.removeLayer(userMarker);
   userMarker=L.marker(userLoc).addTo(map).bindPopup(t("yourLocation"));
   map.setView(userLoc,8);
  }
  if(after)after();else apply();
 }
 function onLocateFailed(denied){
  /* a caller with its own answer to "no position" gets to give it */
  if(failed)return failed(denied);
  // Falling back rather than dead-ending. apply() ignores the distance filter
  // when there is no position, so this runs the search province-wide instead
  // of leaving the person looking at a stale screen and a toast.
  toast(denied?t("locationOffFallback"):t("locationUnavailableFallback"));
  apply();
 }
}
function lakeQuantityFor(l,sp,yr){
 return l.records.filter(r=>(!sp||r.Species===sp)&&(!yr||String(r.Stocking_Year)===String(yr))).reduce((n,r)=>n+(Number(r.Number_of_Fish_Stocked)||0),0);
}

function windDirection(deg){
 const dirs=["N","NE","E","SE","S","SW","W","NW"];return dirs[Math.round((Number(deg)||0)/45)%8];
}
/* ---- Hourly and daily weather (v8i) ------------------------------------
   Environment Canada's town forecasts, from the same service as the alerts.
   They are made for towns, not lakes, so the card always names the town and
   how far off it is. Three rules:
   - A town whose forecast has stopped updating is skipped for the next
     nearest. On 30 Dec 2026 "Greater Sudbury" was still serving 9 December
     (its twin "Sudbury" was current); showing that as today's weather would
     be worse than showing nothing.
   - Only what Environment Canada states is shown. No pressure forecast is
     published, and days further out often carry no wind and no rain chance.
   - The last forecast for a lake is kept on the phone for when there is no
     signal, always with the time it was saved.
   WX_TOWNS: id, latitude, longitude of every forecast town in or near
   Saskatchewan, so one small request (about 4 KB) is enough. */
const ECCC_TOWN_API="https://api.weather.gc.ca/collections/citypageweather-realtime/items/";
const ECCC_LICENCE_URL={en:"https://eccc-msc.github.io/open-data/licence/readme_en/",fr:"https://eccc-msc.github.io/open-data/licence/readme_fr/"};
const WX_TOWNS="ab-15,53.28,-110.03;ab-18,53.02,-112.84;ab-19,49.16,-112.08;ab-20,56.70,-111.36;ab-23,54.47,-110.19;ab-26,53.50,-112.05;ab-27,50.07,-112.11;ab-28,58.71,-111.16;ab-30,49.69,-112.84;ab-32,54.77,-111.98;ab-33,57.04,-111.62;ab-35,49.12,-110.47;ab-43,49.87,-111.38;ab-47,50.22,-111.16;ab-5,52.32,-112.70;ab-51,50.04,-110.68;ab-55,52.84,-110.85;ab-58,50.57,-111.89;ab-59,52.09,-111.45;ab-62,51.46,-112.72;ab-63,53.61,-112.87;ab-67,51.68,-110.26;ab-7,49.78,-112.15;mb-10,50.25,-99.84;mb-12,54.88,-100.02;mb-15,50.77,-99.49;mb-16,49.62,-100.26;mb-20,49.85,-100.93;mb-22,56.46,-100.01;mb-28,50.44,-100.59;mb-30,53.82,-101.25;mb-31,50.66,-99.97;mb-32,51.23,-101.36;mb-35,49.87,-99.36;mb-41,56.85,-101.05;mb-43,51.75,-99.90;mb-45,49.27,-100.99;mb-46,52.11,-101.26;mb-50,53.14,-101.09;mb-52,49.85,-99.95;mb-53,57.89,-101.67;mb-57,53.18,-99.28;mb-58,51.15,-100.05;mb-60,54.77,-101.86;mb-61,49.81,-99.65;mb-66,49.05,-100.25;mb-67,55.74,-101.30;nt-17,60.01,-111.88;nu-19,61.13,-100.88;sk-1,52.67,-106.33;sk-10,49.23,-102.17;sk-11,49.65,-108.42;sk-12,52.85,-104.05;sk-13,56.49,-109.43;sk-14,50.98,-107.13;sk-15,53.92,-106.08;sk-16,49.90,-109.49;sk-17,52.86,-102.39;sk-18,51.12,-106.60;sk-19,51.77,-104.18;sk-2,52.06,-107.98;sk-20,57.36,-106.83;sk-21,51.47,-109.16;sk-22,54.13,-108.43;sk-23,51.56,-107.98;sk-24,50.40,-105.53;sk-25,53.37,-107.52;sk-26,52.37,-108.83;sk-27,53.20,-105.76;sk-28,49.25,-107.73;sk-29,49.63,-109.75;sk-3,51.63,-102.43;sk-30,58.31,-103.63;sk-31,49.67,-103.85;sk-32,50.45,-104.62;sk-33,51.21,-102.45;sk-34,52.78,-108.29;sk-35,51.37,-105.23;sk-36,59.26,-105.84;sk-37,51.49,-107.06;sk-38,55.11,-105.28;sk-39,55.86,-108.48;sk-4,49.63,-102.27;sk-40,52.13,-106.66;sk-41,50.28,-107.79;sk-42,49.11,-105.52;sk-43,50.53,-103.67;sk-44,59.57,-108.61;sk-45,49.52,-108.82;sk-46,52.86,-104.61;sk-47,53.36,-104.01;sk-48,50.38,-102.58;sk-49,51.68,-105.46;sk-5,50.77,-103.79;sk-50,56.33,-103.24;sk-51,49.63,-105.99;sk-52,50.89,-109.54;sk-53,49.13,-102.98;sk-54,49.18,-105.95;sk-55,55.17,-102.94;sk-56,53.28,-109.98;sk-6,52.20,-105.12;sk-7,51.56,-101.90;sk-8,50.93,-102.80;sk-9,50.14,-101.67".split(";").map(x=>{const p=x.split(",");return {id:p[0],lat:+p[1],lon:+p[2]}});
const WX_STORE="sksl-weather",WX_KEEP=12,WX_FRESH=10*60000,WX_TRIES=5;
const WX_HOUR=3600000;

function wxNearest(lat,lon,n){
 return WX_TOWNS.map(w=>({id:w.id,km:distance(lat,lon,w.lat,w.lon)})).sort((a,b)=>a.km-b.km).slice(0,n);
}
/* {en,fr} -> [en,fr], numbers and words alike */
function wxPair(o){return o&&o.en!=null?[o.en,o.fr!=null?o.fr:o.en]:null}
function wxNum(o){const v=o&&o.value?o.value.en:null;return v===null||v===undefined||v===""||!isFinite(v)?null:Number(v)}
function wxWind(w){
 if(!w)return null;
 const s=wxNum(w.speed);if(s===null)return null;
 const d=w.direction?wxPair(w.direction.value||w.direction):null,g=wxNum(w.gust);
 return {s,d,g:g!==null&&g>s?g:null};
}
/* Chance of rain or snow in a written forecast: a percentage, "likely" when it
   is forecast outright with no percentage, or null when none is mentioned. */
function wxChance(text){
 const s=String(text||""),nums=[...s.matchAll(/(\d+) percent/gi)].map(m=>Number(m[1]));
 const sure=s.replace(/(\d+ percent )?(chance|risk) of [^.]*/gi,"").replace(/(blowing|drifting) snow/gi,"");
 if(/\b(rain|showers?|snow|flurries|drizzle|thunderstorms?|thundershowers?|ice pellets|hail|squalls?)\b/i.test(sure))return "likely";
 return nums.length?Math.max(...nums):null;
}
const WX_DAYS=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];
/* Pairs each day with its night. Dates come from the weekday names, counted
   from the day the forecast was issued. */
function wxDays(periods,issued){
 const rows=[];let last=null;
 for(const p of periods||[]){
  const name=String(((p.period||{}).value||{}).en||"").toLowerCase(),wd=WX_DAYS.indexOf(name.split(" ")[0]);
  if(wd<0)continue;
  const night=/night/.test(name);
  const d=new Date(last||issued);d.setHours(12,0,0,0);
  if(!last)while(d.getDay()!==wd&&issued-d<30*WX_HOUR)d.setDate(d.getDate()-1);
  if(d.getDay()!==wd){d.setTime(last||issued);d.setHours(12,0,0,0);for(let i=0;i<7&&d.getDay()!==wd;i++)d.setDate(d.getDate()+1);}
  last=d.getTime();
  let row=rows.find(r=>r.at===last);
  if(!row)rows.push(row={at:last,hi:null,lo:null,pop:null,wind:null,icon:null,text:null,nightOnly:true});
  const temp=((p.temperatures||{}).temperature||[]).map(wxNum).find(x=>x!==null);
  if(temp!==undefined)row[night?"lo":"hi"]=temp;
  const c=wxChance((p.cloudPrecip||{}).en);
  if(c==="likely"||row.pop==="likely")row.pop="likely";
  else if(c!==null)row.pop=Math.max(row.pop||0,c);
  if(!night||row.icon===null){
   const ab=p.abbreviatedForecast||{};
   row.icon=(ab.icon||{}).value??null;row.text=wxPair(ab.textSummary);
   row.wind=((p.winds||{}).periods||[]).map(wxWind).filter(Boolean).reduce((a,b)=>!a||b.s>a.s?b:a,null);
  }
  if(!night)row.nightOnly=false;
 }
 return rows;
}
/* One town's reply, cut down to what the card shows. Null when the forecast
   has stopped updating or carries no usable hours. */
function wxParse(f,now){
 const p=(f&&f.properties)||{},g=p.forecastGroup||{};
 const issued=Date.parse((g.timestamp||{}).en||"");
 const hours=((p.hourlyForecastGroup||{}).hourlyForecasts||[]).map(h=>({
  at:Date.parse(h.timestamp),temp:wxNum(h.temperature),pop:wxNum(h.lop),wind:wxWind(h.wind),
  icon:(h.iconCode||{}).value??null,text:wxPair(h.condition)
 })).filter(h=>isFinite(h.at)&&h.temp!==null&&h.at>now-WX_HOUR).sort((a,b)=>a.at-b.at);
 if(!isFinite(issued)||now-issued>24*WX_HOUR||hours.length<12)return null;
 const c=p.currentConditions||{},seen=Date.parse((c.timestamp||{}).en||"");
 let cur=null;
 if(isFinite(seen)&&now-seen<3*WX_HOUR&&wxNum(c.temperature)!==null){
  const temp=wxNum(c.temperature),wc=wxNum(c.windChill),hx=wxNum(c.humidex);
  const pr=wxNum(c.pressure);
  cur={at:seen,temp,feels:wc!==null&&temp<=5&&wc<temp?wc:hx!==null&&temp>=20&&hx>temp?hx:null,
   wind:wxWind(c.wind),press:pr,trend:pr!==null?((c.pressure.tendency||{}).en||null):null,
   icon:(c.iconCode||{}).value??null,text:wxPair(c.condition)};
 }
 return {town:wxPair(p.name)||["",""],issued,cur,hours,days:wxDays(g.forecasts,issued)};
}

function wxAll(){try{const j=JSON.parse(localStorage.getItem(WX_STORE)||"{}");return j&&typeof j==="object"&&!Array.isArray(j)?j:{}}catch(_){return {}}}
function wxSaved(l){const w=wxAll()[l.key];return w&&Array.isArray(w.hours)&&Array.isArray(w.days)&&Array.isArray(w.town)?w:null}
function wxSave(l,w){
 try{
  const all=wxAll();all[l.key]=w;
  const keep=Object.keys(all).sort((a,b)=>all[b].got-all[a].got).slice(0,WX_KEEP);
  localStorage.setItem(WX_STORE,JSON.stringify(Object.fromEntries(keep.map(k=>[k,all[k]]))));
 }catch(_){/* storage full: the forecast still shows, it just is not kept */}
}
async function weatherForLake(l){
 if(!l||l.lat==null||l.lon==null||!isFinite(l.lat)||!isFinite(l.lon))throw new Error("no coordinates");
 for(const w of wxNearest(l.lat,l.lon,WX_TRIES)){
  const ctl=(typeof AbortController!=="undefined")?new AbortController():null;
  const timer=ctl?setTimeout(()=>ctl.abort(),10000):null;
  try{
   /* a failed connection leaves the loop: another town would fail as well */
   const r=await fetch(ECCC_TOWN_API+w.id+"?f=json",ctl?{signal:ctl.signal}:undefined);
   if(!r.ok){if(r.status===404)continue;throw new Error("weather HTTP "+r.status)}
   const got=Date.now(),x=wxParse(await r.json(),got);
   if(!x)continue;
   x.km=Math.round(w.km);x.got=got;
   wxSave(l,x);
   return x;
  } finally { if(timer)clearTimeout(timer); }
 }
 throw new Error("no current forecast nearby");
}

const WX_ICONS={0:"☀️",1:"🌤️",2:"⛅",3:"🌥️",4:"🌥️",5:"🌤️",6:"🌦️",7:"🌨️",8:"🌨️",9:"⛈️",10:"☁️",11:"🌧️",12:"🌧️",13:"🌧️",14:"🌧️",15:"🌨️",16:"🌨️",17:"🌨️",18:"🌨️",19:"⛈️",23:"🌫️",24:"🌫️",25:"🌨️",26:"❄️",27:"🌨️",28:"🌧️",30:"🌙",31:"🌙",32:"☁️",33:"☁️",34:"☁️",35:"☁️",36:"🌧️",37:"🌨️",38:"🌨️",39:"⛈️",40:"🌨️",41:"🌪️",42:"🌪️",43:"💨",44:"🌫️",45:"🌫️",46:"⛈️",47:"⛈️",48:"🌪️"};
const WX_FROM={N:0,NNE:22.5,NE:45,ENE:67.5,E:90,ESE:112.5,SE:135,SSE:157.5,S:180,SSW:202.5,SW:225,WSW:247.5,W:270,WNW:292.5,NW:315,NNW:337.5};
function wxLang(p){return p?p[appLang==="fr"?1:0]:""}
function wxTemp(n){const r=Math.round(n)||0;return (r<0?"\u2212":"")+Math.abs(r)+"\u00b0"}
function wxPct(n){return n+(appLang==="fr"?"\u00a0%":"%")}
function wxPop(p){return p==="likely"?t("wxLikely"):p?wxPct(p):""}
function wxClock(ms){return new Date(ms).toLocaleTimeString(appLang==="fr"?"fr-CA":"en-CA",{hour:"numeric",minute:"2-digit"})}
function wxHour(ms){const h=new Date(ms).getHours();return appLang==="fr"?h+"\u00a0h":(h%12||12)+(h<12?" am":" pm")}
function wxWhen(ms){
 const d=new Date(ms),today=new Date().toDateString()===d.toDateString();
 return today?t("wxTodayAt").replace("{t}",wxClock(ms))
  :d.toLocaleDateString(appLang==="fr"?"fr-CA":"en-CA",{weekday:"long",month:"long",day:"numeric"})+", "+wxClock(ms);
}
function wxArrow(w){
 const a=w.d&&w.s>0?WX_FROM[w.d[0]]:undefined;
 return a===undefined?"":`<i class="wxArrow" style="transform:rotate(${(a+180)%360}deg)" aria-hidden="true">\u2191</i> `;
}
function wxWindText(w){return !w?"\u2014":w.s<=0?t("wxCalm"):((w.d&&w.d[0]!=="VR"?wxLang(w.d)+" ":"")+w.s)}

/* status: "live", "checking" (saved copy while a new one is fetched) or
   "saved" (no answer from Environment Canada). Returns the three pieces the
   Today card shows in different places, or null when all of it is past. */
function weatherParts(w,status){
 const now=Date.now(),live=status==="live";
 const hours=w.hours.filter(h=>h.at>now-WX_HOUR);
 const midnight=new Date(now);midnight.setHours(0,0,0,0);
 const days=w.days.filter(d=>d.at>=+midnight||(d.nightOnly&&now<d.at+18*WX_HOUR));
 if(!hours.length&&!days.length)return null;
 const from=`${t("wxFrom").replace("{town}",`<b>${esc(wxLang(w.town))}</b>`).replace("{km}",w.km)}${w.km>50?" "+t("wxFar"):""}`;
 let now_="",tiles="";
 if(live&&hours.length){
  const c=w.cur,h=hours[0],icon=c&&c.icon!==null?c.icon:h.icon,wind=c&&c.wind?c.wind:h.wind;
  const trend=c&&c.trend?{rising:["\u2191","wxRising"],falling:["\u2193","wxFalling"],steady:["","wxSteady"]}[c.trend]:null;
  const windTxt=wind?(wind.s>0?t("wxWind")+" "+wxWindText(wind)+" km/h":t("tdCalm")):"";
  now_=`<div class="wxNow"><span class="wxIcon" aria-hidden="true">${WX_ICONS[icon]||""}</span><b>${wxTemp(c?c.temp:h.temp)}</b>
   <div>${esc(wxLang(c&&c.text?c.text:h.text))}${c?(c.feels!==null?`<small>${t("wxFeels").replace("{n}",wxTemp(c.feels))}</small>`:""):`<small>${t("wxForecastFor").replace("{t}",wxHour(h.at))}</small>`}${windTxt?`<small>${esc(windTxt)}</small>`:""}${h.pop===null?"":`<small>${t("tdChance").replace("{n}",wxPct(h.pop))}</small>`}</div></div>`;
  tiles=`<div class="reportCond">
   <div><small>${t("wxWind")}</small><b>${esc(wxWindText(wind))}${wind&&wind.s>0?" km/h":""}</b>${wind&&wind.g?`<i>${t("wxGusts").replace("{n}",wind.g)}</i>`:""}</div>
   <div><small>${t("wxPrecip")}</small><b>${h.pop===null?"\u2014":wxPct(h.pop)}</b><i>${t("wxChanceAt").replace("{t}",wxHour(h.at))}</i></div>
   <div><small>${t("wxPressure")}</small><b>${c&&c.press!==null?c.press.toLocaleString(appLang==="fr"?"fr-CA":"en-CA",{minimumFractionDigits:1,maximumFractionDigits:1})+" kPa":"\u2014"}</b><i>${c&&c.press!==null?(trend?(trend[0]+" "+t(trend[1])).trim():""):t("wxNotMeasured")}</i></div>
  </div>`;
 }else{
  now_=`<div class="wxSaved">${t(status==="checking"?"wxChecking":"wxNoSignal").replace("{when}",wxWhen(w.got))}</div>`;
 }
 const strip=!hours.length?"":`<h4 class="wxHead">${t(live?"wxNext24":"wxHours")}</h4>
  <div class="wxHours" tabindex="0" role="list" aria-label="${t(live?"wxNext24":"wxHours")}">${hours.map(h=>`<div role="listitem"><small>${wxHour(h.at)}</small><span class="wxIcon" role="img" aria-label="${esc(wxLang(h.text))}">${WX_ICONS[h.icon]||""}</span><b>${wxTemp(h.temp)}</b><span class="wxPop">${h.pop===null?"":wxPct(h.pop)}</span><span title="${esc(wxWindText(h.wind))}">${h.wind?wxArrow(h.wind)+h.wind.s:"\u2014"}</span></div>`).join("")}</div>
  <p class="wxKey">${t("wxHoursKey")}</p>`;
 const loc=appLang==="fr"?"fr-CA":"en-CA";
 const table=!days.length?"":`<h4 class="wxHead">${t("wxNextDays")}</h4>
  <div>${days.map(d=>{
   const today=d.at>=+midnight&&d.at<+midnight+24*WX_HOUR;
   const name=d.nightOnly&&(today||d.at<+midnight)?t("wxTonight"):today?t("wxToday"):new Date(d.at).toLocaleDateString(loc,{weekday:"short"});
   return `<div class="wxDay"><b>${esc(name)}</b><span class="wxIcon" role="img" aria-label="${esc(wxLang(d.text))}">${WX_ICONS[d.icon]||""}</span><span>${d.hi!==null?`<b>${wxTemp(d.hi)}</b> `:""}${d.lo!==null?`<span class="wxLow">${wxTemp(d.lo)}</span>`:""}</span><span class="wxPop">${wxPop(d.pop)}</span><span class="wxDayWind">${d.wind?esc(wxWindText(d.wind)):""}</span></div>`}).join("")}</div>
  <p class="wxKey">${t("wxDaysKey")}</p>`;
 return {now:now_,more:tiles+strip+table,from:from+(live?" "+t("wxUpdated").replace("{t}",wxClock(w.got)):"")};
}

/* ---- The Today card (v8j) ----------------------------------------------
   Weather now, sun, moon and the day's solunar rating at the top of the lake
   page; the long parts open on a tap. A weather alert is never folded away.
   The sheet is redrawn when a star is tapped or the advisory file lands, so
   what is open is remembered until another lake is opened. */
const todayOpen=new Set();
let todayLake=null;
function todayFold(id,icon,title,hint,body){
 const on=todayOpen.has(id);
 return `<section class="tdFold"><button type="button" data-tdfold="${id}" aria-expanded="${on}" aria-controls="td-${id}"><span aria-hidden="true">${icon}</span><b>${title}</b><em>${hint}</em>${CAMP_CHEVRON}</button><div class="tdBody" id="td-${id}"${on?"":" hidden"}>${body}</div></section>`;
}
/* The period going on now, or the next one today. */
function solunarNext(s,ms){
 const all=s.majors.map(c=>[c,SOL_MAJOR_HALF]).concat(s.minors.map(c=>[c,SOL_MINOR_HALF]))
  .filter(x=>x[0]+x[1]>ms).sort((a,b)=>(a[0]-a[1])-(b[0]-b[1]));
 if(!all.length)return t("tdNoneLeft");
 const [c,half]=all[0];
 return t(c-half<=ms?"tdNow":"tdNext").replace("{t}",solunarSpan(c,half));
}
/* The next day the month calendar marks "Best". */
function solunarNextBest(date){
 for(let k=0;k<31;k++){
  const d=new Date(date);d.setHours(12,0,0,0);d.setDate(d.getDate()+k);
  if(solunarRating(d)===4)return k===0?t("tdTitle"):t("tdNextDay").replace("{t}",d.toLocaleDateString(appLang==="fr"?"fr-CA":"en-CA",{weekday:"short",month:"short",day:"numeric"}));
 }
 return "";
}
function todayCard(l){
 if(todayLake!==l.key){todayLake=l.key;todayOpen.clear()}
 const now=new Date(),loc=appLang==="fr"?"fr-CA":"en-CA";
 const placed=typeof l.lat==="number"&&typeof l.lon==="number";
 const sun=placed?sunTimes(l.lat,l.lon,now):null,mp=moonPhase(now),rating=solunarRating(now);
 const hhmm=d=>d?d.toLocaleTimeString(loc,{hour:"numeric",minute:"2-digit"}):"\u2014";
 const moonTile=`<div><small>${t("moon")}</small><b>${mp.icon} ${t("moonLitPct").replace("{n}",moonLit(now.getTime()))}</b><i>${t(mp.key)}</i></div>`;
 let sky="",folds="";
 if(placed){
  const len=dayLength(l.lat,l.lon,now),moon=moonRiseSet(l.lat,l.lon,now),s=solunarDay(l.lat,l.lon,now);
  const lenTxt=len?`${Math.floor(len.min/60)}\u00a0h\u00a0${String(len.min%60).padStart(2,"0")} min`:"\u2014";
  const lenDiff=!len?"":len.diff===0?t("daySame"):t(len.diff>0?"dayLonger":"dayShorter").replace("{n}",Math.abs(len.diff));
  const moonBox=(key,m)=>`<div><small>${t(key)}</small><b>${m?hhmm(new Date(m.at)):"\u2014"}</b>${m&&m.next?`<i>${t("moonTomorrow")}</i>`:""}</div>`;
  sky=`<div class="reportCond">
   <div><small>${t("sunrise")}</small><b>${hhmm(sun&&sun.rise)}</b></div>
   <div><small>${t("sunset")}</small><b>${hhmm(sun&&sun.set)}</b></div>
   <div><small>${t("dayLen")}</small><b>${lenTxt}</b><i>${lenDiff}</i></div>
   ${moonBox("moonrise",moon.rise)}
   ${moonBox("moonset",moon.set)}
   ${moonTile}
  </div>`;
  folds=todayFold("times","\u{1F3A3}",t("tdTimes"),solunarNext(s,now.getTime()),solunarBlock(l))
   +todayFold("best","\u{1F4C5}",t("tdBest"),solunarNextBest(now),`<div id="solCal" class="solCal solunar"></div><p class="microcopy">${t("tdTradition")}</p>`)
   +todayFold("sky",mp.icon,t("tdSky"),"",sky);
 }
 return `<div id="lake-weather" class="tabAnchor"></div><div class="infoCard todayCard" id="todayCard">
 <div class="tdHead"><h3>${t("tdTitle")}</h3><span>${esc(now.toLocaleDateString(loc,{weekday:"long",month:"long",day:"numeric"}))}</span></div>
 <div id="weatherNow"><span class="weatherLoading">${t("wxLoading")}</span></div>
 <div class="reportCond">
  <div><small>${t("tdSun")}</small><b>${hhmm(sun&&sun.rise)}</b><b>${hhmm(sun&&sun.set)}</b></div>
  ${moonTile}
  <div><small>${t("tdSolunar")}</small><b>${t(SOL_WORD[rating])}</b>${solunarStars(rating)}</div>
 </div>
 <div id="weatherAlertBox" aria-live="polite"><span class="tdAlertLine">${t("checkingAlerts")}</span></div>
 ${todayFold("weather","\u{1F324}\uFE0F",t("tdWeather"),"",`<div id="weatherForecast"><span class="weatherLoading">${t("wxLoading")}</span></div>
 <div class="weatherActions"><a target="_blank" rel="noopener" href="${ECCC_WEATHER_HOME}">${t("ecWeather")}</a><button type="button" id="refreshAlerts">${t("wxRefresh")}</button></div>
 <p class="microcopy">${t("wxNote")}</p>`)}${folds}
 <p class="tdFoot"><span id="weatherFrom"></span><a target="_blank" rel="noopener" href="${ECCC_LICENCE_URL[appLang==="fr"?"fr":"en"]}">${t("wxSource")}</a></p></div>`;
}
function wireToday(l){
 const card=$("todayCard");if(!card)return;
 card.addEventListener("click",ev=>{
  const b=ev.target.closest("[data-tdfold]");if(!b)return;
  const id=b.dataset.tdfold,body=$("td-"+id),open=body.hidden;
  body.hidden=!open;b.setAttribute("aria-expanded",String(open));
  if(open)todayOpen.add(id);else todayOpen.delete(id);
 });
 wireSolunar(l);wireWeather(l);
}
async function loadForecast(l,force){
 /* held from the start: if another lake is opened meanwhile, a late answer
    lands in the old, discarded card and not in the new one */
 const now=$("weatherNow"),more=$("weatherForecast"),from=$("weatherFrom");
 if(!now||!more||!from)return;
 const put=p=>{now.innerHTML=p.now;more.innerHTML=p.more;from.innerHTML=p.from?p.from+"<br>":""};
 const msg=(cls,key)=>{const h=`<div class="${cls}">${t(key)}</div>`;put({now:h,more:h,from:""})};
 const saved=wxSaved(l);
 if(saved&&!force&&Date.now()-saved.got<WX_FRESH&&Date.now()>=saved.got){
  const p=weatherParts(saved,"live");if(p){put(p);return}
 }
 const old=saved&&weatherParts(saved,"checking");
 if(old)put(old);else msg("weatherLoading","wxLoading");
 let p=null;
 try{ p=weatherParts(await weatherForLake(l),"live"); }
 catch(err){ p=saved?weatherParts(saved,"saved"):null; }
 if(p)put(p);else msg("weatherUnavailable","wxUnavailable");
}
async function wireWeather(l){
 const box=$("weatherAlertBox");if(!box)return;
 const load=async()=>{
  box.innerHTML=`<span class="tdAlertLine">${t("checkingAlerts")}</span>`;
  /* A failed or odd answer must never read as "no alerts". */
  let alerts;
  try{ alerts=await weatherAlertsForLake(l);if(!Array.isArray(alerts))throw new Error("no alert data"); }
  catch(err){ box.innerHTML=`<span class="tdAlertLine">${t("alertsUnavailable")}</span>`; return; }
  if(!alerts.length){box.innerHTML=`<span class="tdAlertLine ok">\u2713 ${t("tdNoAlert")}</span>`;return}
  box.innerHTML=alerts.slice(0,5).map(f=>{const p=f.properties||{};return `<div class="weatherAlert"><b>⚠ ${esc(p.alert_name_en||p.alert_short_name_en||t("weatherAlert"))}</b><span>${esc(p.feature_name_en||p.province||t("lakeArea"))}</span>${p.alert_type?`<span>${esc(p.alert_type)}</span>`:""}</div>`}).join("");
 };
 const b=$("refreshAlerts");if(b)b.onclick=()=>{load();loadForecast(l,true)};
 loadForecast(l);await load();
}

/* ---- Ported from Ontario v7n (mtb-v1m) ----------------------------------
   sunTimes / moonPhase: pure astronomy, no province in them.
   attachTapHold: the vendored Leaflet is 1.1.1, which predates TapHold
   (added 1.8), so on iOS a long press never fired contextmenu and the
   add-a-spot panel could not be opened from a phone. Same bug, same fix.
   makeBaseLayer: Toporama renders each WMS tile on demand and drops most of
   a screenful of simultaneous requests; a dropped tile stayed grey forever.
   Caps in-flight requests at six and retries twice. Manitoba uses the same
   Toporama service, so this was live here too.
   --------------------------------------------------------------------- */
/* ---- Solunar forecast (v8f) -------------------------------------------
   The traditional solunar table: two "major" periods centred on the moon
   being overhead and underfoot, two "minor" periods centred on moonrise and
   moonset, and a day rating that peaks at new and full moon. Everything is
   worked out on the phone from the lake's own position, so it needs no
   signal and no outside service.
   It is shown as what it is, a tradition many anglers plan by, with a note
   that says so.
   Moon position: the main terms of the lunar series (after Meeus). Checked
   against a full ephemeris over a year at three Ontario locations: rise,
   set and transit agree to within a few minutes, far finer than a one- or
   two-hour window needs. */
const SOL_STEP=2*60000;            /* sampling step for the moon's height */
const SOL_H0=0.125;                /* moon's centre at rise/set, degrees */
const SOL_MAJOR_HALF=60*60000, SOL_MINOR_HALF=30*60000;
/* Height of the moon above the horizon and its hour angle (0 = due south,
   overhead; 180 = underfoot), both in degrees. */
function moonPosition(ms,lat,lon){
 const rad=Math.PI/180,e=rad*23.4397;
 const d=ms/86400000+2440587.5-2451545;
 const M=rad*(134.963+13.064993*d),F=rad*(93.272+13.229350*d);
 const D=rad*(297.850+12.190749*d),S=rad*(357.529+0.98560028*d);
 /* the largest terms of the lunar theory; leaving out evection and the
    variation alone would put the moon up to 2 degrees (8 minutes) out */
 const l=rad*(218.316+13.176396*d+6.289*Math.sin(M)+1.274*Math.sin(2*D-M)+0.658*Math.sin(2*D)
   +0.214*Math.sin(2*M)-0.186*Math.sin(S)-0.114*Math.sin(2*F)+0.059*Math.sin(2*D-2*M)
   +0.057*Math.sin(2*D-S-M)+0.053*Math.sin(2*D+M)+0.046*Math.sin(2*D-S)-0.041*Math.sin(S-M)
   -0.035*Math.sin(D)-0.030*Math.sin(S+M));
 const b=rad*(5.128*Math.sin(F)+0.281*Math.sin(M+F)+0.278*Math.sin(M-F)+0.173*Math.sin(2*D-F)
   +0.055*Math.sin(2*D-M+F)+0.046*Math.sin(2*D-M-F)+0.033*Math.sin(2*D+F));
 const ra=Math.atan2(Math.sin(l)*Math.cos(e)-Math.tan(b)*Math.sin(e),Math.cos(l));
 const dec=Math.asin(Math.sin(b)*Math.cos(e)+Math.cos(b)*Math.sin(e)*Math.sin(l));
 const phi=rad*lat,H=rad*(280.46061837+360.98564736629*d)+rad*lon-ra;
 return {alt:Math.asin(Math.sin(phi)*Math.sin(dec)+Math.cos(phi)*Math.cos(dec)*Math.cos(H))/rad,
         sinH:Math.sin(H),cosH:Math.cos(H)};
}
function moonAltitude(ms,lat,lon){return moonPosition(ms,lat,lon).alt}
/* The moon's four events for one local day. Looks three hours either side of
   the day so a period that straddles midnight still shows on the chart. */
function solunarDay(lat,lon,date){
 const day=new Date(date||new Date());day.setHours(0,0,0,0);
 const next=new Date(day);next.setDate(next.getDate()+1);
 const start=day.getTime(),end=next.getTime();
 const t0=start-3*3600000,t1=end+3*3600000;
 const rise=[],set=[],up=[],down=[];
 /* where a value crosses zero between two samples, by straight line */
 const cross=(tm,v0,v1)=>Math.round(tm-SOL_STEP+SOL_STEP*(v0/(v0-v1)));
 let p=null;
 for(let tm=t0;tm<=t1;tm+=SOL_STEP){
  const q=moonPosition(tm,lat,lon);
  if(p){
   const a0=p.alt-SOL_H0,a1=q.alt-SOL_H0;
   if(a0<0&&a1>=0)rise.push(cross(tm,a0,a1));
   if(a0>=0&&a1<0)set.push(cross(tm,a0,a1));
   /* crossing the meridian: sin(H) changes sign; cos(H) says which side */
   if(p.sinH<0&&q.sinH>=0&&q.cosH>0)up.push(cross(tm,p.sinH,q.sinH));
   if(p.sinH>0&&q.sinH<=0&&q.cosH<0)down.push(cross(tm,p.sinH,q.sinH));
  }
  p=q;
 }
 const inDay=x=>x>=start&&x<end,asc=(a,b)=>a-b;
 const majorsAll=up.concat(down).sort(asc),minorsAll=rise.concat(set).sort(asc);
 return {start,end,majorsAll,minorsAll,majors:majorsAll.filter(inDay),minors:minorsAll.filter(inDay)};
}
/* 1 to 4. The traditional rule: strongest within about a day of new or full
   moon, tapering to the quarters. */
function solunarRating(date){
 const d=new Date(date||new Date());d.setHours(12,0,0,0);
 const f=moonPhase(d).frac,off=Math.min(f,Math.abs(f-0.5),1-f);
 return off<0.035?4:off<0.085?3:off<0.15?2:1;
}
/* 48 bars across the day, 0-100. A low base, a rise around each period and a
   smaller one at dawn and dusk. A picture of the table, not a measurement. */
function solunarBars(s,sun){
 const w=(s.end-s.start)/48,bump=(tm,c,width,h)=>h*Math.exp(-Math.pow((tm-c)/width,2));
 const out=[];
 for(let i=0;i<48;i++){
  const tm=s.start+(i+0.5)*w;let v=18;
  s.majorsAll.forEach(c=>v+=bump(tm,c,70*60000,62));
  s.minorsAll.forEach(c=>v+=bump(tm,c,40*60000,40));
  if(sun){v+=bump(tm,sun.rise.getTime(),45*60000,22);v+=bump(tm,sun.set.getTime(),45*60000,22)}
  out.push(Math.min(100,Math.round(v)));
 }
 return out;
}
function solunarClock(ms){
 const d=new Date(ms),h=d.getHours(),m=String(d.getMinutes()).padStart(2,"0");
 if(appLang==="fr")return {txt:h+"\u00a0h\u00a0"+m,mer:""};
 return {txt:(h%12||12)+":"+m,mer:h<12?"am":"pm"};
}
/* "4:38 – 6:38 am", "11:02 am – 12:02 pm", "4 h 38 – 6 h 38": short enough to
   stay on one line in a half-width box. */
function solunarSpan(centre,half){
 const a=solunarClock(centre-half),b=solunarClock(centre+half);
 /* the space before the dash never breaks, so a long span folds after it */
 if(!b.mer)return a.txt+"\u00a0\u2013 "+b.txt;
 return (a.mer===b.mer?a.txt:a.txt+"\u00a0"+a.mer)+"\u00a0\u2013 "+b.txt+"\u00a0"+b.mer;
}
const SOL_WORD=["","solFair","solGood","solVeryGood","solBest"];
function solunarStars(n){
 return `<span class="solStars" role="img" aria-label="${t("solStarsAria").replace("{n}",n)}">${"\u2605".repeat(n)}<i>${"\u2605".repeat(4-n)}</i></span>`;
}
/* ---- Best-days month calendar (v8g) -----------------------------------
   Every day of a month with the same solunarRating the 7-day strip uses, so
   the two can never disagree. Tapping a day works out its periods for this
   lake. All on the phone: no signal needed. */
/* How far the moon is ahead of the sun, 0-360. Used only to put the four
   phase marks on the right date; moonPhase's average month can be most of a
   day out. */
function moonElongation(ms){
 const rad=Math.PI/180,d=ms/86400000+2440587.5-2451545;
 const M=rad*(134.963+13.064993*d),F=rad*(93.272+13.229350*d);
 const D=rad*(297.850+12.190749*d),S=rad*(357.529+0.98560028*d);
 const moon=218.316+13.176396*d+6.289*Math.sin(M)+1.274*Math.sin(2*D-M)+0.658*Math.sin(2*D)
   +0.214*Math.sin(2*M)-0.186*Math.sin(S)-0.114*Math.sin(2*F);
 const sun=280.459+0.98564736*d+1.915*Math.sin(S)+0.020*Math.sin(2*S);
 return (((moon-sun)%360)+360)%360;
}
/* The principal phase that falls inside this local day, or null. */
function lunarPhaseMark(date){
 const a=new Date(date);a.setHours(0,0,0,0);
 const b=new Date(a);b.setDate(b.getDate()+1);
 const q0=Math.floor(moonElongation(a.getTime())/90),q1=Math.floor(moonElongation(b.getTime())/90);
 if(q0===q1)return null;
 return [{key:"moonNew",icon:"\u{1F311}"},{key:"moonFirst",icon:"\u{1F313}"},
         {key:"moonFull",icon:"\u{1F315}"},{key:"moonLast",icon:"\u{1F317}"}][q1];
}
function solunarMonth(y,m){
 const n=new Date(y,m+1,0).getDate(),out=[];
 for(let d=1;d<=n;d++){const date=new Date(y,m,d,12);out.push({d,date,rating:solunarRating(date),phase:lunarPhaseMark(date)})}
 return out;
}
/* Runs of top-rated days, from day `from` on: [[21,23]] */
function solunarBestRuns(days,from){
 const runs=[];
 days.forEach(x=>{
  if(x.rating<4||x.d<from)return;
  const last=runs[runs.length-1];
  if(last&&last[1]===x.d-1)last[1]=x.d;else runs.push([x.d,x.d]);
 });
 return runs;
}
function solunarPeriods(s,noneKey){
 const list=(arr,half)=>arr.length?arr.map(c=>`<b>${solunarSpan(c,half)}</b>`).join(""):`<b class="solNone">${t(noneKey)}</b>`;
 return `<div class="solPeriods">
   <div class="solBox"><small>${t("solMajor")}</small>${list(s.majors,SOL_MAJOR_HALF)}</div>
   <div class="solBox"><small>${t("solMinor")}</small>${list(s.minors,SOL_MINOR_HALF)}</div>
  </div>`;
}
function solunarCalHTML(l,st){
 const loc=appLang==="fr"?"fr-CA":"en-CA",now=new Date();
 const days=solunarMonth(st.y,st.m),lead=days[0].date.getDay();
 const midnight=new Date(now);midnight.setHours(0,0,0,0);
 const isNow=st.y===now.getFullYear()&&st.m===now.getMonth();
 const runs=solunarBestRuns(days,isNow?now.getDate():1);
 const short=d=>days[d-1].date.toLocaleDateString(loc,{weekday:"short"}).replace(".","")+"\u00a0"+d;
 const runTxt=runs.map(r=>r[0]===r[1]?short(r[0]):t("solCalRange").replace("{a}",short(r[0])).replace("{b}",short(r[1]))).join(", ");
 const title=days[0].date.toLocaleDateString(loc,{month:"long",year:"numeric"});
 const heads=[];for(let i=0;i<7;i++)heads.push(`<small aria-hidden="true">${new Date(2023,0,1+i,12).toLocaleDateString(loc,{weekday:"narrow"})}</small>`);
 const cells=days.map(x=>{
  const end=new Date(x.date);end.setHours(24,0,0,0);
  const today=isNow&&x.d===now.getDate(),past=end<=midnight;
  const label=[x.date.toLocaleDateString(loc,{weekday:"long",month:"long",day:"numeric"}),t(SOL_WORD[x.rating]),x.phase?t(x.phase.key):""].filter(Boolean).join(", ");
  return `<button type="button" class="calDay r${x.rating}${past?" past":""}${today?" today":""}" data-solday="${x.d}" aria-pressed="${x.d===st.sel}"${today?' aria-current="date"':""} aria-label="${esc(label)}"><b>${x.d}</b><em>${"\u2605".repeat(x.rating)}</em>${x.phase?`<i>${x.phase.icon}</i>`:""}</button>`;
 }).join("");
 const sel=days[st.sel-1];
 return `<div class="calHead"><button type="button" data-solmove="-1" aria-label="${t("solCalPrev")}">\u2039</button><strong aria-live="polite">${esc(title.charAt(0).toUpperCase()+title.slice(1))}</strong><button type="button" data-solmove="1" aria-label="${t("solCalNext")}">\u203a</button></div>
  <p class="calBest">${runs.length?`<b>${t(isNow?"solCalLeft":"solCalBest")}</b> ${esc(runTxt)}`:t("solCalNoneLeft")}</p>
  <div class="calGrid">${heads.join("")}${"<span></span>".repeat(lead)}${cells}</div>
  <div class="calKey">${[1,2,3,4].map(r=>`<span><u class="r${r}"></u>${t(SOL_WORD[r])}</span>`).join("")}</div>
  <div class="calPick">
   <div class="solHead"><div><b class="solRate">${t(SOL_WORD[sel.rating])}</b>${solunarStars(sel.rating)}</div>
   <div class="solWhen">${esc(sel.date.toLocaleDateString(loc,{weekday:"long",month:"long",day:"numeric"}))}</div></div>
   ${solunarPeriods(solunarDay(l.lat,l.lon,sel.date),"solCalNone")}
  </div>`;
}
function wireSolunar(l){
 const cal=$("solCal");if(!cal)return;
 const now=new Date(),st={y:now.getFullYear(),m:now.getMonth(),sel:now.getDate()};
 const draw=focus=>{cal.innerHTML=solunarCalHTML(l,st);if(focus){const e=cal.querySelector(focus);if(e)e.focus({preventScroll:true})}};
 draw();
 cal.onclick=ev=>{
  const mv=ev.target.closest("[data-solmove]"),dy=ev.target.closest("[data-solday]");
  if(mv){
   const d=new Date(st.y,st.m+Number(mv.dataset.solmove),1,12),n=new Date();
   st.y=d.getFullYear();st.m=d.getMonth();
   /* today when it is this month, otherwise the month's first best day */
   if(st.y===n.getFullYear()&&st.m===n.getMonth())st.sel=n.getDate();
   else{const r=solunarBestRuns(solunarMonth(st.y,st.m),1);st.sel=r.length?r[0][0]:1}
   draw(`[data-solmove="${mv.dataset.solmove}"]`);
  }else if(dy){st.sel=Number(dy.dataset.solday);draw(`[data-solday="${st.sel}"]`)}
 };
}
function solunarBlock(l){
 if(!l||typeof l.lat!=="number"||typeof l.lon!=="number")return "";
 const now=new Date(),loc=appLang==="fr"?"fr-CA":"en-CA";
 const s=solunarDay(l.lat,l.lon,now),sun=sunTimes(l.lat,l.lon,now),mp=moonPhase(now);
 const rating=solunarRating(now),bars=solunarBars(s,sun);
 const nowI=Math.min(47,Math.max(0,Math.floor((now.getTime()-s.start)/((s.end-s.start)/48))));
 const week=[];
 for(let k=0;k<7;k++){
  const d=new Date(s.start);d.setDate(d.getDate()+k);d.setHours(12,0,0,0);
  const r=solunarRating(d);
  week.push(`<div class="solDay${k===0?" today":""}"><small>${esc(d.toLocaleDateString(loc,{weekday:"short"}).replace(".",""))}</small><b>${d.getDate()}</b><span aria-hidden="true">${moonPhase(d).icon}</span><em aria-label="${t(SOL_WORD[r])}">${"\u2605".repeat(r)}</em></div>`);
 }
 return `<div class="solunar" id="solunarBlock">
  <div class="solHead">
   <div><b class="solRate">${t(SOL_WORD[rating])}</b>${solunarStars(rating)}</div>
   <div class="solWhen">${mp.icon} ${t(mp.key)}<br>${esc(now.toLocaleDateString(loc,{weekday:"long",month:"long",day:"numeric"}))}</div>
  </div>
  <div class="solBars" aria-hidden="true">${bars.map((v,i)=>`<i class="${i===nowI?"now":v>60?"hi":v>38?"mid":""}" style="height:${Math.max(6,v)}%"></i>`).join("")}</div>
  <div class="solAxis" aria-hidden="true"><span>${t("solAxis0")}</span><span>${t("solAxis6")}</span><span>${t("solAxis12")}</span><span>${t("solAxis18")}</span><span>${t("solAxis0")}</span></div>
  ${solunarPeriods(s,"solNone")}
  <div class="solWeekTitle">${t("solNext7")}</div>
  <div class="solWeek">${week.join("")}</div>
  <p class="microcopy solNote">${t("solNote")}</p>
 </div>`;
}

/* ---- Moon details (v8h) --------------------------
   Today's moonrise and moonset. The moon rises about 50 minutes later each
   day, so roughly once a month it does not rise (or set) before midnight;
   then the next one, just after midnight, is given and marked next:true. */
function moonRiseSet(lat,lon,date){
 const s=solunarDay(lat,lon,date);
 const rising=x=>moonAltitude(x+10*60000,lat,lon)>SOL_H0;
 const pick=want=>{
  const c=s.minorsAll.find(x=>x>=s.start&&rising(x)===want);
  return c===undefined?null:{at:c,next:c>=s.end};
 };
 return {rise:pick(true),set:pick(false)};
}
/* Share of the moon's face that is lit, 0-100. */
function moonLit(ms){return Math.round((1-Math.cos(moonElongation(ms)*Math.PI/180))*50)}
/* Length of the day in minutes, and the change from yesterday. The length is
   taken from the times as shown, so the three boxes always add up. */
function dayLength(lat,lon,date){
 const y=new Date(date||new Date());y.setHours(12,0,0,0);y.setDate(y.getDate()-1);
 const a=sunTimes(lat,lon,date),b=sunTimes(lat,lon,y);
 if(!a||!b)return null;
 const m=d=>Math.floor(d.getTime()/60000);
 return {min:m(a.set)-m(a.rise),diff:Math.round(((a.set-a.rise)-(b.set-b.rise))/60000)};
}

/* Sunrise and sunset, NOAA solar position, computed locally so the card
   still fills in with no signal. Returns local Date objects, or null above
   the arctic circle where the sun may not rise or set at all. */
function sunTimes(lat,lon,date){
 /* from local noon: the evening is already tomorrow in universal time, which
    used to bring up the next day's times */
 const d=new Date(date||new Date());d.setHours(12,0,0,0);
 const rad=Math.PI/180, deg=180/Math.PI;
 /* Standard sunrise equation. n counts whole days since J2000, which is the
    step an earlier draft got wrong by using day-of-year -- that put every
    result half a day out. lw is west longitude, positive. */
 const jd=d.getTime()/86400000+2440587.5;
 const n=Math.round(jd-2451545.0+0.0008);
 const Jstar=n-lon/360;   /* west of Greenwich, solar noon is later in UTC */
 const M=(357.5291+0.98560028*Jstar)%360;
 const C=1.9148*Math.sin(M*rad)+0.02*Math.sin(2*M*rad)+0.0003*Math.sin(3*M*rad);
 const L=(M+C+180+102.9372)%360;
 const transit=2451545.0+Jstar+0.0053*Math.sin(M*rad)-0.0069*Math.sin(2*L*rad);
 const dec=Math.asin(Math.sin(L*rad)*Math.sin(23.44*rad))*deg;
 const cosH=(Math.sin(-0.833*rad)-Math.sin(lat*rad)*Math.sin(dec*rad))/
            (Math.cos(lat*rad)*Math.cos(dec*rad));
 if(cosH>1||cosH<-1)return null;           /* no sunrise or no sunset today */
 const H=Math.acos(cosH)*deg;
 const toDate=j=>new Date((j-2440587.5)*86400000);
 return {rise:toDate(transit-H/360),set:toDate(transit+H/360)};
}

function moonPhase(date){
 const d=date||new Date();
 const known=Date.UTC(2000,0,6,18,14);      /* a known new moon */
 const syn=29.530588853*86400000;
 let age=(((d.getTime()-known)%syn)+syn)%syn/syn;   /* 0..1 through the cycle */
 const names=["moonNew","moonWaxCres","moonFirst","moonWaxGib",
              "moonFull","moonWanGib","moonLast","moonWanCres"];
 const icons=["\u{1F311}","\u{1F312}","\u{1F313}","\u{1F314}",
              "\u{1F315}","\u{1F316}","\u{1F317}","\u{1F318}"];
 const i=Math.floor(age*8+0.5)%8;
 return {key:names[i],icon:icons[i],frac:age};
}

function attachTapHold(mapObj){
 /* Leaflet 1.1.1 predates the TapHold handler (added in 1.8), so on iOS a
    press-and-hold never becomes a contextmenu event and spotLongPress was
    simply never called -- the feature worked on a desktop right-click and
    nowhere else. Rather than move the whole app to a new Leaflet, this is
    the one behaviour we actually need, hand-rolled: 550ms, cancelled by a
    drag of more than 10px or by a second finger (pinch-zoom). */
 const el=mapObj.getContainer();
 let timer=null,startX=0,startY=0,fired=false;
 const cancel=()=>{if(timer){clearTimeout(timer);timer=null}};
 el.addEventListener("touchstart",function(ev){
  fired=false;
  if(!ev.touches||ev.touches.length!==1){cancel();return}
  const t=ev.touches[0];startX=t.clientX;startY=t.clientY;
  const pt=mapObj.mouseEventToContainerPoint(t);
  cancel();
  timer=setTimeout(function(){
   timer=null;fired=true;
   try{
    const ll=mapObj.containerPointToLatLng(pt);
    spotLongPress({latlng:ll,originalEvent:null});
    if(navigator.vibrate)try{navigator.vibrate(10)}catch(_){}
   }catch(_){}
  },550);
 },{passive:true});
 el.addEventListener("touchmove",function(ev){
  if(!timer)return;
  if(!ev.touches||ev.touches.length!==1){cancel();return}
  const t=ev.touches[0];
  if(Math.abs(t.clientX-startX)>10||Math.abs(t.clientY-startY)>10)cancel();
 },{passive:true});
 el.addEventListener("touchend",function(ev){
  cancel();
  /* Swallow the click Safari synthesises after the hold, or the sheet we
     just opened would immediately receive a stray tap. */
  if(fired&&ev.cancelable)try{ev.preventDefault()}catch(_){}
  fired=false;
 },{passive:false});
 el.addEventListener("touchcancel",cancel,{passive:true});
}

const WMS_MAX_INFLIGHT=6, WMS_RETRIES=2, WMS_RETRY_MS=900;
function makeBaseLayer(b){
 if(!b.wms)return L.tileLayer(b.url,b.opts);
 const layer=L.tileLayer.wms(b.url,b.opts);
 let inflight=0; const queue=[];
 function pump(){while(inflight<WMS_MAX_INFLIGHT&&queue.length)queue.shift()()}
 /* Replacing createTile outright rather than wrapping Leaflet's: Leaflet's
    own version assigns img.src immediately, so anything that wraps it has
    already lost the race and ends up asking for every tile twice. Owning the
    element means the queue actually gates the request. Mirrors Leaflet's
    createTile otherwise -- same alt, role and crossOrigin handling -- and
    still calls done() exactly once, which its tile bookkeeping relies on. */
 layer.createTile=function(coords,done){
  const img=document.createElement("img");
  const co=this.options.crossOrigin;
  if(co||co==="")img.crossOrigin=co===true?"":co;
  img.alt=""; img.setAttribute("role","presentation");
  const url=this.getTileUrl(coords);
  let tries=0, settled=false, active=false, dead=false;
  const settle=err=>{if(settled)return;settled=true;done(err,img)};
  /* (from Ontario v7q) the counter is only ever touched through ask/release, and release
     is a no-op unless THIS tile really holds a slot. Before, every load
     event subtracted one -- and Leaflet fires an extra one whenever it
     discards a tile (it swaps the image for a blank). Each pan or zoom
     pushed the counter below zero and the six-at-a-time cap stopped holding. */
  const release=()=>{if(active){active=false;inflight--}};
  const ask=()=>{if(dead)return;active=true;inflight++;img.src=url};
  /* Listeners, not img.onload/onerror: when Leaflet abandons tiles on a zoom
     it overwrites those two properties, which would strand a slot forever. */
  img.addEventListener("load",()=>{
   /* A blank image means Leaflet threw this tile away. Free its slot if it
      had one, never request it again, and do not report it as loaded. */
   if(img.getAttribute("src")===L.Util.emptyImageUrl){dead=true;release();pump();return}
   release();pump();settle(null);
  });
  img.addEventListener("error",()=>{
   if(dead)return;
   release();
   /* Back off further each time: a server shedding load needs a moment, and
      hammering it is what caused the drop in the first place. */
   if(tries++<WMS_RETRIES)setTimeout(()=>{queue.push(ask);pump()},WMS_RETRY_MS*tries);
   else settle(new Error("tile"));
   pump();
  });
  queue.push(ask); pump();
  return img;
 };
 return layer;
}

function lakeOverviewTabs(l){
 const sections=[
  ["overview",t("overview")],["weather",t("weather")],["stocking",t("stocking")],["rules",t("regulations")],["access",t("access")],
  ["species",t("fishSpecies")],["depth",t("depth")],["eating",t("eatingAdvice")],["trips",t("trips")]
 ];
 return `<div class="lakeTabs">${sections.map((s,i)=>`<button class="${i===0?"active":""}" data-laketab="${s[0]}">${s[1]}</button>`).join("")}</div>`;
}
function recentNearMe(){
 const run=()=>{
  currentView="recentnear";searched=true;townOrigin=null;$("search").value="";$("species").value="";$("year").value="";$("radius").value="100";
  commitFilters();
  shown=[...lakes].filter(l=>distance(userLoc[0],userLoc[1],l.lat,l.lon)<=100)
    .sort((a,b)=>b.latestYear-a.latestYear || distance(userLoc[0],userLoc[1],a.lat,a.lon)-distance(userLoc[0],userLoc[1],b.lat,b.lon));
  $("listTitle").textContent=t("recentWithin100");
  render();
 };
 if(!userLoc)locate(run);else run();
}
function setView(v){
 currentView=v;
 document.querySelectorAll(".tabs button").forEach(b=>{
  const on=b.dataset.view===v;
  b.classList.toggle("active",on);b.setAttribute("aria-selected",String(on));
 });
 const active=document.querySelector(".tabs button.active");
 if(active&&active.scrollIntoView)active.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"});

 // Every section declares which views it belongs to. Before this, only the
 // resources panel was hidden, so Explore's hero, stats and shortcuts sat
 // underneath whichever tab you picked.
 document.querySelectorAll("[data-show]").forEach(el=>{
  el.hidden=!el.dataset.show.split(" ").includes(v);
 });
 /* Explore has two halves. The switch is only ever visible on Explore, and
    body.campMode is what hides the lake half -- see styles.css. */
 const camp=v==="explore"&&exploreMode==="camping";
 document.body.classList.toggle("campMode",camp);
 if(v!=="trips")document.body.classList.remove("planPicking");
 /* "filtering" compacts the lake panel while a lake search is active. It
    must not carry over and hide the Camping panel's heading; render() sets
    it again as soon as the lake half is redrawn. */
 if(camp)document.body.classList.remove("filtering");
 document.querySelectorAll(".modeSwitch button").forEach(b=>{
  const on=b.dataset.mode===exploreMode;
  b.classList.toggle("active",on);b.setAttribute("aria-pressed",String(on));
 });
 if(!camp){
  destroyParkMap();
  /* The main map was display:none while Camping showed; Leaflet has to
     re-measure or it draws into a zero-sized box. */
  if(v==="explore"&&mapAvailable&&map)setTimeout(()=>{try{map.invalidateSize()}catch(e){}},80);
 }

 window.scrollTo({top:0,behavior:"smooth"});

 if(v==="resources")return;
 if(v==="spots")return renderAllSpots();
 if(v==="trips")return renderTrips();
 apply();
}

function syncTabs(){
 // "Recent Near Me" is a shortcut on Explore, not a view of its own, so it
 // reports back as Explore rather than as a tab that no longer exists.
 const map={recentnear:"explore",findfish:"explore",near:"explore"};
 setView(map[currentView]||currentView);
}
const fs2=$("favSearch");if(fs2)fs2.oninput=()=>{clearTimeout(fs2._t);fs2._t=setTimeout(apply,200)};
/* Full-screen map. A depth chart is the one thing in this app worth the whole
   screen — contour labels crowd each other in a card. The button swaps to a
   close cross while expanded, Escape backs out on a keyboard, and Leaflet is
   told to re-measure after the CSS has applied or it draws into the old,
   smaller box and leaves grey where the new edges are. */
(function(){
 const btn=$("mapExpand"),card=document.querySelector(".mapcard");
 if(!btn||!card)return;
 const OPEN=EXPAND_ICON,SHUT=COLLAPSE_ICON;
 function setFull(on){
  card.classList.toggle("isFull",on);
  btn.innerHTML=on?SHUT:OPEN;
  btn.setAttribute("aria-label",on?t("closeMap"):t("expandMap"));
  document.body.style.overflow=on?"hidden":"";
  if(mapAvailable&&map)setTimeout(()=>{try{map.invalidateSize()}catch(e){}},80);
 }
 btn.onclick=()=>setFull(!card.classList.contains("isFull"));
 document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&card.classList.contains("isFull"))setFull(false);
 });
})();
$("showFMZ").onchange=()=>{$("showFMZ").checked?loadFMZ(true):renderFMZ()};
/* Contours follow the view when Depth is selected. Debounced: a pinch-zoom
   fires moveend repeatedly and each one is a query against a 239k-line layer. */
if(mapAvailable&&map&&map.on){
 let mt=null;
 map.on("moveend zoomend",()=>{clearTimeout(mt);mt=setTimeout(refreshMainContours,400)});
}

$("searchBtn").onclick=runSearch;

/* The fifth way to search. Near Me carried "Use my location" until v2l folded
   it into Explore, and the control left with the tab — so after a town search
   there was no way back to your own position except pressing Clear, which
   also threw away the species and the distance. This clears only the centre.
   The search box is emptied because a town name left sitting in it would
   re-establish the town as the centre on the very next search. */
const gtm=$("goToMapBtn");
if(gtm)gtm.onclick=()=>{
 /* Jump straight to the map card. It lives a long scroll below the hero, and
    "where is the map" was a real question — this answers it in one tap. */
 const mc=document.querySelector(".mapcard");
 if(mc)mc.scrollIntoView({behavior:"smooth",block:"start"});
};
const uml=$("useMyLocation");
if(uml)uml.onclick=()=>{
 townOrigin=null;
 const box=$("search");if(box)box.value="";
 commitFilters();
 if(!userLoc)locate(runSearch);else runSearch();
};
$("search").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();$("search").blur();runSearch()}};
$("search").oninput=markFiltersDirty;
$("species").onchange=markFiltersDirty;
$("year").onchange=markFiltersDirty;
$("radius").onchange=markFiltersDirty;
document.addEventListener("click",e=>{
 if(e.target.closest("#distancePrompt"))locate(apply);
 /* Lakes / Camping switch, and "See park" on a lake sheet (delegated: the
    sheet is rebuilt on every open). */
 const mb=e.target.closest(".modeSwitch button");
 if(mb)setExploreMode(mb.dataset.mode);
 const fp=e.target.closest("[data-favpark]");
 if(fp){toggleFavPark(fp.dataset.favpark);return}
 const pb=e.target.closest(".parkBaseSwitch button");
 if(pb){setParkBasemap(pb.dataset.pbase);return}
 const px=e.target.closest(".parkMapExpand");
 if(px){setParkFull(!px.closest(".parkMapBlock").classList.contains("isFull"));return}
 const op=e.target.closest("[data-openpark]");
 if(op)openParkFromLake(op.dataset.openpark);
 /* The lake sheet's Map/Topo/Depth tabs. Delegated because detail() rebuilds
    the sheet's HTML on every open, which would orphan a per-button handler. */
 const db=e.target.closest(".detailBaseSwitch button");
 if(db)setDetailBasemap(db.dataset.dbase);
 /* The lake sheet's fullscreen button — same treatment as the main map's,
    delegated for the same rebuild reason. The contours are the thing that
    earns the whole screen, and they live here more than anywhere. */
 const ex=e.target.closest(".detailMapExpand");
 if(ex)setDetailFull(!ex.closest(".detailMapBlock").classList.contains("isFull"));
});
function setDetailFull(on){
 const block=document.querySelector(".detailMapBlock"),
       btn=document.querySelector(".detailMapExpand");
 if(!block||!btn)return;
 block.classList.toggle("isFull",on);
 btn.innerHTML=on?COLLAPSE_ICON:EXPAND_ICON;
 btn.setAttribute("aria-label",on?t("closeMap"):t("expandMap"));
 if(detailMap)setTimeout(()=>{try{detailMap.invalidateSize()}catch(e){}},80);
}
document.addEventListener("keydown",e=>{
 if(e.key!=="Escape")return;
 const block=document.querySelector(".detailMapBlock.isFull");
 if(block)setDetailFull(false);
});
document.querySelectorAll(".baseSwitch button").forEach(b=>b.onclick=()=>setBasemap(b.dataset.base));
setBasemap(baseKey);
const so=$("sort");if(so)so.onchange=markFiltersDirty;
// The access filter needs the access-point file loaded before it can mean
// anything, so asking for it fetches it rather than silently matching nothing.
$("clearFilters").onclick=()=>{townOrigin=null;$("search").value="";$("species").value="";$("year").value="";$("radius").value=DEFAULT_RADIUS;const so=$("sort");if(so)so.value=DEFAULT_SORT;clearFiltersDirty();commitFilters();searched=false;currentView="explore";forgetLastSearch();apply();syncClearButton()};


$("recentNearBtn").onclick=recentNearMe;
$("recentBtn").onclick=()=>{townOrigin=null;$("search").value="";$("species").value="";$("year").value="";$("radius").value="";commitFilters();searched=true;currentView="explore";shown=[...lakes].sort((a,b)=>b.latestYear-a.latestYear);render()};
document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>setView(b.dataset.view));
/* v4m — Trevor: with a lake page open you could still scroll the lake list
   underneath it. Every sheet opens and closes by toggling the "hidden" class
   from a dozen call sites, so rather than patch each one, watch the class:
   whenever any sheet is visible the body is frozen in place (position:fixed
   at the current scroll offset — the only lock iOS respects), and when the
   last sheet closes the page is put back exactly where it was. */
let sheetScrollY=0;
function syncSheetLock(){
 const open=[...document.querySelectorAll(".sheet")].some(s=>!s.classList.contains("hidden"));
 const locked=document.body.classList.contains("sheetOpen");
 if(open&&!locked){
  sheetScrollY=window.scrollY||document.documentElement.scrollTop||0;
  document.body.style.top=-sheetScrollY+"px";
  document.body.classList.add("sheetOpen");
 }else if(!open&&locked){
  document.body.classList.remove("sheetOpen");
  document.body.style.top="";
  window.scrollTo(0,sheetScrollY);
 }
}
{
 const mo=new MutationObserver(syncSheetLock);
 document.querySelectorAll(".sheet").forEach(s=>mo.observe(s,{attributes:true,attributeFilter:["class"]}));
 syncSheetLock();
}
$("closeSheet").onclick=()=>$("sheet").classList.add("hidden");
$("closeTrip").onclick=()=>$("tripSheet").classList.add("hidden");$("tripSheet").onclick=e=>{if(e.target===$("tripSheet"))$("tripSheet").classList.add("hidden")};$("sheet").onclick=e=>{if(e.target===$("sheet"))$("sheet").classList.add("hidden")};
load();
/* Durable-store restore runs beside load(), not inside it: the lake database
   and the person's own data are independent, and neither should wait for the
   other. If the Documents copy was newer, whatever is on screen re-renders. */
restoreDurable().then(changed=>{if(changed){renderTrips();apply()}});
syncClearButton();   // a restored search should arrive with Clear already armed
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});



function toast(msg){
 let el=document.getElementById("toast");
 if(!el){el=document.createElement("div");el.id="toast";el.setAttribute("role","status");document.body.appendChild(el)}
 el.textContent=msg;el.classList.add("show");
 clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove("show"),4200);
}

const nativeBridge=k=>window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers[k];

/* ---------------------------------------------------------------------------
   Durable storage.

   Trips, catches, saved lakes and recents live in localStorage, and inside a
   WKWebView iOS treats that as WEBSITE data: it can be purged under storage
   pressure, and Settings > Clear Website Data wipes it silently. A season of
   catch logs is not something to keep in evictable storage.

   In the native app the real copy is an ordinary JSON file in the app's own
   Documents folder, which iOS never evicts and which device backups include:

     reads  — startup fetches __storage/osl-user.json. The custom scheme
              handler serves it from Documents; on the plain web there is
              nothing at that path, the fetch 404s, and localStorage remains
              the store, exactly as before.
     writes — every save still hits localStorage first (instant, and the web
              version's only store), then hands the same payload to the
              persistStore native bridge, which writes the file atomically.
              Writes cannot go through the custom scheme: WKWebView strips
              request bodies on custom-scheme fetches, a long-standing WebKit
              quirk, so this half rides a WKScriptMessageHandler like the
              location bridge does.

   Newer copy wins on startup, decided by a savedAt stamp kept in both places
   — covers a restored device, a cleared web view, and the first run after
   this update (migration is just "the file does not exist yet, write it").

   Language, units and text size stay plain localStorage on purpose: losing
   them costs two taps, and rebuilding them here would be complexity spent on
   nothing. */
const DURABLE_KEYS=["sksl-trips","sksl-favorites","sksl-recent","sksl-review-asked",
 "sksl-spots","sksl-spots-shown","sksl-saved-trails","sksl-trails-shown","sksl-trail",
 /* planned trips */
 "sksl-plans",
 /* parks starred in Camping */
 "sksl-fav-parks"];
const SAVED_AT_KEY="sksl-saved-at";
/* Keys whose value must parse as JSON. sksl-review-asked is a plain flag. */
const DURABLE_JSON_KEYS=DURABLE_KEYS.filter(k=>k!=="sksl-review-asked");
/* What was stored when the page opened. If the Documents copy then turns out
   to be the newer one, only what the person changed in between is carried
   over onto it. Stamping those early changes as "newest" instead would let an
   emptied web store win over the good file. */
const bootStore={};
for(const k of DURABLE_KEYS){try{bootStore[k]=localStorage.getItem(k)}catch(e){}}
function mergeEarly(was,now,kept){
 const id=x=>x&&typeof x==="object"?(x.id!=null?"#"+x.id:JSON.stringify(x)):"="+x;
 if(Array.isArray(now)){
  was=Array.isArray(was)?was:[];kept=Array.isArray(kept)?kept:[];
  const old=new Map(was.map(x=>[id(x),JSON.stringify(x)])),cur=new Set(now.map(id));
  const fresh=now.filter(x=>old.get(id(x))!==JSON.stringify(x)),mine=new Set(fresh.map(id));
  return fresh.concat(kept.filter(x=>!mine.has(id(x))&&!(old.has(id(x))&&!cur.has(id(x)))));
 }
 if(!now||typeof now!=="object")return now;
 was=was||{};
 const out=Object.assign({},kept);
 for(const k of new Set(Object.keys(was).concat(Object.keys(now)))){
  if(JSON.stringify(was[k])===JSON.stringify(now[k]))continue;
  if(k in now)out[k]=mergeEarly(was[k],now[k],out[k]);else delete out[k];
 }
 return out;
}
function withEarlyEdits(k,fileText){
 const was=bootStore[k],now=storedRaw(k);
 if(now==null||now===was)return fileText;
 if(DURABLE_JSON_KEYS.indexOf(k)<0)return now;
 const read=x=>{try{return JSON.parse(x)}catch(e){return null}};
 const n=read(now);if(n==null)return fileText;
 let out=mergeEarly(read(was),n,read(fileText));
 if(k==="sksl-recent")out=out.slice(0,10);
 return JSON.stringify(out);
}
function storedReadable(k){
 const raw=localStorage.getItem(k);
 if(raw==null)return true;
 try{const v=JSON.parse(raw);return v!=null&&typeof v==="object"}catch(e){return false}
}
/* One write a moment later, wrapped so a failure here can never break the
   save that called it. */
let durableTimer=0;
function durableSoon(){
 try{clearTimeout(durableTimer);durableTimer=setTimeout(()=>{try{persistDurable()}catch(e){}},150)}catch(e){}
}
/* Nothing is written to the Documents file until startup has read it. A save
   in the first instant after launch used to be able to stamp an emptied web
   store as "newest", and the good file was then ignored. (From Ontario v7q.) */
var durableReady=false;   /* var on purpose: readable (as undefined) even if a save runs before this line */

function persistDurable(){
 if(!durableReady)return;
 const stamp=Date.now();
 /* with something held back in unsavedStore, the file must stay the newer copy */
 if(!Object.keys(unsavedStore).length)try{localStorage.setItem(SAVED_AT_KEY,String(stamp))}catch(e){}
 const br=nativeBridge("persistStore");
 if(!br)return;
 const data={};
 for(const k of DURABLE_KEYS){const v=storedRaw(k);if(v!=null)data[k]=v}
 try{br.postMessage(JSON.stringify({savedAt:stamp,data}))}catch(e){}
}

/* Adopt the Documents copy when it is the newer one, then re-init the
   in-memory structures the top of this file already built from localStorage.
   Returns true when anything changed so the caller can re-render. */
function reloadDurableState(){
 trips=storedList("sksl-trips");
 favoriteKeys=new Set(storedList("sksl-favorites"));
 recentLakes=storedList("sksl-recent");
 savedSpots=storedJSON("sksl-spots",{});shownSpotIds=storedJSON("sksl-spots-shown",{});
 savedTrails=storedJSON("sksl-saved-trails",[]);shownTrailIds=storedJSON("sksl-trails-shown",[]);
 reloadFavParks();
 try{redrawSavedTrails();redrawSpots()}catch(e){}
}
async function restoreDurable(){
 let file=null,fileSeen=false;
 try{
  const r=await fetch("__storage/osl-user.json",{cache:"no-store"});
  if(r.ok){
   /* S8: a file that exists but will not parse must not be overwritten by
      the write at the end of this function. */
   fileSeen=true;
   file=await r.json();
  }
 }catch(e){ /* the plain web: nothing at that path, and nothing to do */ }
 /* The app keeps the file from before the last save as osl-user.bak.json.
    Nothing used to read it. It is used when the main file is missing, will
    not parse, or holds nothing at all while the copy does. */
 let recovered=false;
 const holds=f=>!!(f&&f.data&&typeof f.data==="object"&&Object.keys(f.data).some(k=>typeof f.data[k]==="string"));
 if(nativeBridge("persistStore")&&!holds(file)){
  try{
   const r=await fetch("__storage/osl-user.bak.json",{cache:"no-store"});
   if(r.ok){const b=await r.json();if(holds(b)){file=b;recovered=true}}
  }catch(e){}
 }
 const localAt=Number(localStorage.getItem(SAVED_AT_KEY)||0);
 let changed=false;
 /* The Documents copy wins when it is newer -- and, key by key, when the web
    copy of that key can no longer be read at all. (From Ontario v7q.) */
 /* A recovered copy is older than the stamp of the save that went wrong, so
    it also wins when the phone holds nothing of its own. */
 const fileNewer=!!(file&&file.data&&(Number(file.savedAt||0)>localAt||(recovered&&DURABLE_JSON_KEYS.every(k=>storedRaw(k)==null))));
 if(file&&file.data){
  for(const k of DURABLE_KEYS){
   if(!fileNewer&&!(DURABLE_JSON_KEYS.indexOf(k)>=0&&!storedReadable(k)))continue;
   if(typeof file.data[k]!=="string")continue;
   /* The file is only trusted for JSON keys if it parses. */
   if(DURABLE_JSON_KEYS.indexOf(k)>=0){try{JSON.parse(file.data[k])}catch(e){continue}}
   const text=fileNewer?withEarlyEdits(k,file.data[k]):file.data[k];
   if(text!==localStorage.getItem(k)){storeSave(k,text);changed=true}
  }
  if(changed){
   if(fileNewer){try{localStorage.setItem(SAVED_AT_KEY,String(file.savedAt))}catch(e){}}
   reloadDurableState();
   migrateTrips();
   plans=readPlans();
  }
 }
 // First run after this update, or a fresh install restored from an iCloud
 // device backup: make sure the Documents file exists from here on. On the
 // web this is only the stamp write. Skipped when a file was there but
 // unreadable, so a damaged copy is never replaced with an empty one.
 durableReady=true;
 if(!(fileSeen&&!file))persistDurable();
 // The web fallback can at least ask Safari not to evict. Best effort;
 // browsers that do not support it ignore it.
 if(!nativeBridge("persistStore")&&navigator.storage&&navigator.storage.persist)
  navigator.storage.persist().catch(()=>{});
 return changed;
}

window.__nativeBackupFailed=()=>toast(t("backupFailed"));

async function exportMyData(){
 /* photos first: they are read from where they are kept */
 const photos=await photosForBackup();
 const payload={app:"Saskatchewan Stocked Lakes",version:APP_VERSION,exported:new Date().toISOString(),
  trips:storedJSON("sksl-trips",[]),
  favorites:storedJSON("sksl-favorites",[]),
  recent:storedJSON("sksl-recent",[]),
  spots:savedSpots,spotsShown:shownSpotIds,savedTrails:savedTrails,trailsShown:shownTrailIds,
  plans:storedJSON("sksl-plans",[]),
  favParks:storedJSON("sksl-fav-parks",[])};
 if(Object.keys(photos).length)payload.photos=photos;
 const json=JSON.stringify(payload,null,2);
 const filename="saskatchewan-stocked-lakes-backup.json";

 // In the iOS app this goes to the native share sheet. WKWebView will not
 // download a blob URL, so the anchor path below does nothing there.
 const native=nativeBridge("saveBackup");
 if(native){
  native.postMessage({filename,text:json});
  return;
 }

 const blob=new Blob([json],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download=filename;a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),4000);
 toast(t("backupSaved"));
}

/* A backup replaces what is on the device, so it asks first, with the counts
   side by side. Nothing to lose on this device: nothing to ask. */
/* A backup is a file from outside the app. Before anything is written, every
   list in it must hold what the app would have put there, and every id must
   be a plain number or a short plain word, since ids end up in the page. */
function backupOk(d){
 const obj=v=>!!v&&typeof v==="object"&&!Array.isArray(v);
 const idOk=v=>(typeof v==="number"&&isFinite(v))||(typeof v==="string"&&/^[\w.-]{1,64}$/.test(v));
 const ids=(v,depth)=>{
  if(depth>12)return false;
  if(Array.isArray(v))return v.every(x=>ids(x,depth+1));
  if(obj(v))return Object.keys(v).every(k=>(k==="id"?idOk(v[k]):ids(v[k],depth+1)));
  return true;
 };
 const list=(v,each)=>v==null||(Array.isArray(v)&&v.every(each));
 const text=x=>typeof x==="string";
 return obj(d)&&ids(d,0)
  &&list(d.trips,tr=>obj(tr)&&idOk(tr.id)&&list(tr.catches,obj)&&list(tr.checklist,obj))
  &&list(d.favorites,text)&&list(d.recent,text)&&list(d.trails,obj)&&list(d.savedTrails,obj)&&list(d.plans,obj)
  &&(d.spots==null||(obj(d.spots)&&Object.values(d.spots).every(x=>list(x,obj))));
}
function importMyData(file){
 const r=new FileReader();
 r.onload=()=>{
  let d=null;
  try{d=JSON.parse(r.result)}catch(e){}
  if(!d||typeof d!=="object"||!["trips","favorites","spots","trails","savedTrails","favParks","plans"].some(k=>d[k]&&typeof d[k]==="object")||!backupOk(d))return toast(t("restoreBad"));
  const spotsIn=o=>Object.values(o&&typeof o==="object"?o:{}).reduce((n,x)=>n+(Array.isArray(x)?x.length:0),0);
  const len=x=>Array.isArray(x)?x.length:0;
  const here=[trips.length,favoriteKeys.size,spotsIn(savedSpots)];
  if(!here.some(Boolean)&&!savedTrails.length&&!favoriteParks.size&&!plans.length)return restoreMyData(d);
  const line=(key,c)=>t(key).replace("{t}",num(c[0])).replace("{l}",num(c[1])).replace("{s}",num(c[2]));
  askFirst(t("restoreAsk"),[t("restoreBody"),line("restoreHas",[len(d.trips),len(d.favorites),spotsIn(d.spots)]),line("restoreHere",here)],t("restoreYes"),()=>restoreMyData(d));
 };
 r.readAsText(file);
}
/* A question in the page itself: the app's web view shows no browser question box. */
function askFirst(title,lines,yes,go){
 const box=document.createElement("div");
 box.className="onboarding askFirst";box.setAttribute("role","alertdialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label",title);
 box.innerHTML=`<div class="onboardCard"><h2>${esc(title)}</h2>${lines.map(x=>`<p>${esc(x)}</p>`).join("")}<button type="button" class="askNo primaryModalAction">${t("cancel")}</button><button type="button" class="askYes">${esc(yes)}</button></div>`;
 const back=document.activeElement,close=()=>{box.remove();if(back&&back.focus)back.focus({preventScroll:true})};
 box.onclick=e=>{if(e.target===box||e.target.closest(".askNo"))close();else if(e.target.closest(".askYes")){close();go()}};
 box.onkeydown=e=>{if(e.key==="Escape")close()};
 document.body.appendChild(box);box.querySelector(".askNo").focus();
}
function restoreMyData(d){
  const before={};
  for(const k of DURABLE_KEYS)before[k]=storedRaw(k);
  try{
   if(Array.isArray(d.trips))localStorage.setItem("sksl-trips",JSON.stringify(d.trips));
   if(Array.isArray(d.favorites))localStorage.setItem("sksl-favorites",JSON.stringify(d.favorites));
   if(Array.isArray(d.recent))localStorage.setItem("sksl-recent",JSON.stringify(d.recent));
   if(d.spots&&typeof d.spots==="object"&&!Array.isArray(d.spots))localStorage.setItem("sksl-spots",JSON.stringify(d.spots));
   if(d.spotsShown&&typeof d.spotsShown==="object"&&!Array.isArray(d.spotsShown))localStorage.setItem("sksl-spots-shown",JSON.stringify(d.spotsShown));
   const tr=Array.isArray(d.savedTrails)?d.savedTrails:d.trails;   /* "trails" is Ontario's name for it */
   if(Array.isArray(tr))localStorage.setItem("sksl-saved-trails",JSON.stringify(tr));
   if(Array.isArray(d.trailsShown))localStorage.setItem("sksl-trails-shown",JSON.stringify(d.trailsShown));
   /* Saved parks: only when the backup carries them, so a backup made before
      v8c leaves the parks already saved on this phone alone. */
   if(Array.isArray(d.favParks))localStorage.setItem("sksl-fav-parks",JSON.stringify(d.favParks.filter(x=>typeof x==="string")));
   /* Plans: a backup made before this version leaves the ones on this phone alone. */
   if(Array.isArray(d.plans))localStorage.setItem("sksl-plans",JSON.stringify(d.plans.filter(planValid)));
   unsavedStore={};
   /* memory first; the Documents file is written only once that has worked */
   reloadDurableState();
   migrateTrips();
   plans=readPlans();planForm=null;planStep="form";planFound=null;planFormOpen=false;
   persistDurable();
   photosAfterRestore(d);
   apply();toast(t("restoreDone"));
  }catch(e){
   /* put everything back, in storage and in memory, rather than leave half of each */
   for(const k of DURABLE_KEYS){try{if(before[k]==null)localStorage.removeItem(k);else localStorage.setItem(k,before[k])}catch(_){}}
   try{
   reloadDurableState();
   migrateTrips();
   plans=readPlans();planForm=null;planStep="form";planFound=null;planFormOpen=false;
   apply()}catch(_){}
   toast(t(e&&(e.name==="QuotaExceededError"||e.code===22)?"storageFull":"restoreBad"));
  }
}

function helpMarkup(){
 return `<div class="helpHero"><img class="brandMark large" src="icons/icon-192.png" alt=""><div><h2>${t("helpTitle")}</h2><p>${t("disclaimer")}</p></div></div>
 <div class="helpGrid">
  <section><h3>${t("helpFind")}</h3><p>${t("helpFindText")}</p></section>
  <section><h3>${t("helpRules")}</h3><p>${t("helpRulesText")}</p></section>
  <section><h3>${t("helpTrips")}</h3><p>${t("helpTripsText")}</p></section>
  <section><h3>${t("helpWeather")}</h3><p>${t("helpWeatherText")}</p></section>
  <section><h3>${t("privacy")}</h3><p>${t("privacyText")}</p></section>
 </div>
 <div class="aboutBlock"><h3>${t("dataSources")}</h3>
  <a target="_blank" rel="noopener" href="${SK_FISHING_HOME}">Saskatchewan Fish and Wildlife</a>
  <a target="_blank" rel="noopener" href="${SK_ANGLERS_GUIDE}">Saskatchewan Anglers Guide</a>
  <a target="_blank" rel="noopener" href="${SK_FISHING_HOME}">Contaminants in Saskatchewan fish</a>
  <a target="_blank" rel="noopener" href="https://weather.gc.ca/">Environment Canada Weather</a>
 </div>
 ${speciesArtCredit?`<div class="aboutBlock"><h3>${t("illustrations")}</h3>
  <p class="helpNote">${esc(speciesArtCredit).replace(/[.\s]+$/,"")}. ${t("plateAboutNote")}</p>
 </div>`:""}
 <div class="aboutBlock"><h3>${t("yourData")}</h3><p class="helpNote">${t("yourDataText")}</p>
  <div class="dataActions">
   <button id="exportData" type="button">${t("exportData")}</button>
   <label class="importBtn">${t("importData")}<input id="importData" type="file" accept="application/json,.json" hidden></label>
  </div>
 </div>
 <div class="versionStamp">Saskatchewan Stocked Lakes • ${APP_VERSION}<span>© 2026 Richard J Allinson and Trevor Allinson</span><span class="rightsNote">${t("rightsNote")}</span><a class="privacyLink" target="_blank" rel="noopener" href="${PRIVACY_URL}">${t("privacyPolicy")}</a></div>`;
}

const TEXT_SIZES=["standard","large","larger"];
function applyTextSize(size){
 document.body.classList.remove("text-large","text-larger");
 if(size==="large")document.body.classList.add("text-large");
 if(size==="larger")document.body.classList.add("text-larger");
 localStorage.setItem("sksl-textsize",size);
}
function currentTextSize(){return localStorage.getItem("sksl-textsize")||"standard"}

function settingsMarkup(){
 const size=currentTextSize();
 const label={standard:appLang==="fr"?"Standard":"Standard",large:appLang==="fr"?"Grand":"Large",larger:appLang==="fr"?"Très grand":"Larger"};
 return `<h2 class="sheetTitle">${t("settings")}</h2>

 <section class="setBlock">
  <h3>${t("textSize")}</h3>
  <p class="setNote">${t("textSizeNote")}</p>
  <div class="segmented" role="group" aria-label="${t("textSize")}">
   ${TEXT_SIZES.map(v=>`<button type="button" data-size="${v}" class="${v===size?"on":""}">${label[v]}</button>`).join("")}
  </div>
  <p class="sizePreview">${t("sizePreview")}</p>
 </section>

 <section class="setBlock">
  <h3>${t("language")}</h3>
  <div class="segmented" role="group" aria-label="${t("language")}">
   <button type="button" data-lang="en" class="${appLang==="en"?"on":""}">English</button>
   <button type="button" data-lang="fr" class="${appLang==="fr"?"on":""}">Français</button>
  </div>
 </section>

 <section class="setBlock">
  <h3>${t("onOpening")}</h3>
  <p class="setNote">${t("onOpeningNote")}</p>
  <div class="segmented" role="group" aria-label="${t("onOpening")}">
   <button type="button" data-restore="1" class="${restoreSearchEnabled()?"on":""}">${t("reopenLastSearch")}</button>
   <button type="button" data-restore="0" class="${restoreSearchEnabled()?"":"on"}">${t("startFresh")}</button>
  </div>
 </section>

 <section class="setBlock">
  <h3>${t("units")}</h3>
  <p class="setNote">${t("unitsNote")}</p>
  <div class="segmented" role="group" aria-label="${t("units")}">
   <button type="button" data-units="metric" class="${currentUnits()==="metric"?"on":""}">${t("metric")}</button>
   <button type="button" data-units="imperial" class="${currentUnits()==="imperial"?"on":""}">${t("imperial")}</button>
  </div>
 </section>

 <section class="setBlock">
  <h3>${t("location")}</h3>
  <p class="setNote">${t("locationNote")}</p>
  <button id="setLocate" class="ghostbtn wide" type="button">${t("useLocation")}</button>
 </section>

 ${appLang==="fr"?`<section class="setBlock">
  <h3>${t("language")}</h3>
  <p class="setNote">${t("regsEnglishNote")}</p>
 </section>`:""}

 <section class="setBlock">
  <h3>${t("stockingData")}</h3>
  <p class="setNote">${t("stockingDataNote")}</p>
  <p class="setNote">${stockingBuilt?`${t("asOf")} ${esc(stockingBuilt)}.`:t("liveData")}</p>
 </section>

 <section class="setBlock">
  <h3>${t("yourData")}</h3>
  <p class="setNote">${t("yourDataText")}</p>
  <div class="dataActions">
   <button id="exportData" type="button">${t("exportData")}</button>
   <label class="importBtn">${t("importData")}<input id="importData" type="file" accept="application/json,.json" hidden></label>
  </div>
 </section>

 <section class="setBlock">
  <button id="openHelpFromSettings" class="ghostbtn wide" type="button">${t("helpTitle")}</button>
 </section>

 <div class="versionStamp">Saskatchewan Stocked Lakes • ${APP_VERSION}<span>© 2026 Richard J Allinson and Trevor Allinson</span><span class="rightsNote">${t("rightsNote")}</span><a class="privacyLink" target="_blank" rel="noopener" href="${PRIVACY_URL}">${t("privacyPolicy")}</a></div>`;
}

function openSettings(){
 const c=$("settingsContent");if(!c)return;
 c.innerHTML=settingsMarkup();
 c.querySelectorAll("[data-size]").forEach(b=>b.onclick=()=>{applyTextSize(b.dataset.size);openSettings()});
 c.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{setLanguage(b.dataset.lang);openSettings()});
 c.querySelectorAll("[data-restore]").forEach(b=>b.onclick=()=>{
  setRestoreSearch(b.dataset.restore==="1");
  // Turning it on from a screen you have already searched should capture
  // that search, not wait for the next one.
  if(b.dataset.restore==="1"&&searched)saveLastSearch();
  openSettings();
 });
 c.querySelectorAll("[data-units]").forEach(b=>b.onclick=()=>{
  setUnits(b.dataset.units);openSettings();
  if(tripTabFor!==null&&!$("tripSheet").classList.contains("hidden"))openTrip(tripTabFor);
 });
 const sl=$("setLocate");if(sl)sl.onclick=()=>{$("settingsSheet").classList.add("hidden");locate(apply)};

 const ex=$("exportData");if(ex)ex.onclick=exportMyData;
 const im=$("importData");if(im)im.onchange=e=>{const f=e.target.files[0];if(f)importMyData(f);e.target.value=""};
 const oh=$("openHelpFromSettings");if(oh)oh.onclick=()=>{$("settingsSheet").classList.add("hidden");openHelp()};
 $("settingsSheet").classList.remove("hidden");
}

function openHelp(){
 const c=$("helpContent");if(c)c.innerHTML=helpMarkup();
 // Backup lives in Settings now; Help just points at it.
 const ex=$("exportData");if(ex)ex.onclick=exportMyData;
 const im=$("importData");if(im)im.onchange=e=>{const f=e.target.files[0];if(f)importMyData(f);e.target.value=""};
 $("helpSheet").classList.remove("hidden");
}
function wireShell(){
 const hb=$("helpBtn"),ch=$("closeHelp"),hs=$("helpSheet"),ob=$("onboarding"),co=$("closeOnboarding"),se=$("startExploring");
 const sb=$("settingsBtn"),cs=$("closeSettings"),ss=$("settingsSheet");
 if(sb)sb.onclick=openSettings;
 if(cs)cs.onclick=()=>ss.classList.add("hidden");
 if(ss)ss.onclick=e=>{if(e.target===ss)ss.classList.add("hidden")};
 applyTextSize(currentTextSize());
 if(hb)hb.onclick=openHelp;if(ch)ch.onclick=()=>hs.classList.add("hidden");
 if(hs)hs.onclick=e=>{if(e.target===hs)hs.classList.add("hidden")};
 const closeOnboard=()=>{if(ob)ob.classList.add("hidden");localStorage.setItem("sksl-onboarded-v1t","1")};
 if(co)co.onclick=closeOnboard;
 /* "Start Exploring" asks for location, once, on first run.

    v2y refused to prompt at startup on the grounds that a permission dialog
    is a poor greeting. Trevor pointed out that anyone opening a
    find-me-a-lake app expects to be asked, and he is right — the mistake was
    treating "never prompt at startup" as the rule instead of "never prompt
    without context". This is a tap on a button reading Start Exploring, on
    the one screen that has just explained what the app does. That is context,
    and a user gesture, which is what the permission API wants anyway.

    Declining costs nothing: every distance feature already degrades to a
    province-wide search, and the button behaves the same either way. */
 if(se)se.onclick=()=>{
  closeOnboard();setView("explore");
  const askedKey="sksl-asked-location";
  if(!localStorage.getItem(askedKey)&&(navigator.geolocation||nativeBridge("requestLocation"))){
   localStorage.setItem(askedKey,"1");
   if(!userLoc)locate(apply);
  }
 };
 if(ob&&!localStorage.getItem("sksl-onboarded-v1t"))ob.classList.remove("hidden");
}

document.addEventListener("DOMContentLoaded",()=>{
 const en=$("langEN"),fr=$("langFR");
 if(en)en.onclick=()=>setLanguage("en");
 if(fr)fr.onclick=()=>setLanguage("fr");
 restoreLocation();
 migrateTrips();
 setLanguage(appLang);wireShell();
 refreshLocationQuietly();
 window.addEventListener("hashchange",openLakeFromHash);
});

/* ---- The master Spots screen -------------------------------------------
   The map panel answers "what is on this lake"; this answers "where are all
   my spots". Same storage, second door: anything long-pressed onto a lake
   map appears here at once, and a delete here removes it there too.
   Rows carry their own edit controls so tidying up never costs a trip to
   the lake and back, while tapping the row opens the lake itself -- the
   planning case, which is the common one. */
let allSpotsFilter=null,allSpotsIconFilter=null,allSpotsQuery="",allSpotsEditing=null;
let allSpotsCollapsed={};
/* ---- Share a lake (ported from Ontario v7n, mtb-v1m) ---- */
/* PROTOTYPE: a shared link points back at wherever this copy is hosted. The
   App Store build needs the app's own public address here. */
const SHARE_BASE=location.protocol.indexOf("http")===0?location.href.split("#")[0].split("?")[0]:"https://richardjallinson.github.io/Saskatchewan-Stocked-Lakes/";
function lakeShareUrl(l){ return SHARE_BASE+"#lake="+encodeURIComponent(l.key); }

function lakeShareText(l){
 const lines=[];
 lines.push(l.name+" \u2014 Saskatchewan Stocked Lakes");
 if(l.stocked&&l.records&&l.records.length){
  const r=l.records[0];
  const sp=r.Species?speciesLabel(r.Species):"";
  const yr=r.Stocking_Year||l.latestYear||"";
  if(sp||yr)lines.push([t("stockedWord"),sp,yr].filter(Boolean).join(" "));
 }
 const facts=[];
 if(l.depthMax)facts.push(t("maxDepth")+" "+depthFt(l.depthMax)+" ft");
 if(facts.length)lines.push(facts.join(" \u00b7 "));
 lines.push(lakeShareUrl(l));
 return lines.join("\n");
}

async function shareLake(l){
 const text=lakeShareText(l), url=lakeShareUrl(l);
 /* Inside the wrapper, hand the text straight to UIActivityViewController.
    navigator.share needs a user-gesture context that the bridge round trip
    can lose, and a silent failure reads as a dead button. */
 const native=nativeBridge("shareText");
 if(native){ try{ native.postMessage({text}); return; }catch(e){} }
 try{
  if(navigator.share){ await navigator.share({title:l.name,text,url}); return; }
 }catch(e){ if(e&&e.name==="AbortError")return; }
 try{
  await navigator.clipboard.writeText(text);
  toast(t("shareCopied"));
 }catch(e){ toast(t("shareFail")); }
}

function openLakeFromHash(){
 const m=/[#&]lake=([^&]+)/.exec(location.hash||"");
 if(!m)return false;
 let k; try{ k=decodeURIComponent(m[1]); }catch(e){ k=m[1]; }
 const l=lakeByKey(k);
 if(!l)return false;
 detail(l);
 return true;
}

function lakeByKey(k){
 return lakes.find(l=>String(l.key)===String(k))||
        lakes.find(l=>String(l.waterbodyId||"")===String(k))||null;
}
function allSpotsRows(){
 const out=[];
 Object.keys(savedSpots||{}).forEach(lk=>{
  const lake=lakeByKey(lk);
  (savedSpots[lk]||[]).forEach(sp=>{
   out.push({sp,lk,lake,lakeName:lake?lake.name:t("spotUnfiled")});
  });
 });
 const c=userLoc;
 out.forEach(r=>{r.km=(c&&c.length===2)?distance(c[0],c[1],r.sp.lat,r.sp.lon):null});
 /* Nearest first: "what is close to me this weekend" is the question this
    list exists to answer. Without a fix, newest first. */
 out.sort((a,b)=>{
  if(a.km!=null&&b.km!=null)return a.km-b.km;
  if(a.km!=null)return -1;
  if(b.km!=null)return 1;
  return (b.sp.ts||0)-(a.sp.ts||0);
 });
 return out;
}
function renderAllSpots(){
 const host=document.getElementById("allSpotsView");
 if(!host)return;
 let rows=allSpotsRows();
 if(allSpotsFilter)rows=rows.filter(r=>r.sp.color===allSpotsFilter);
 if(allSpotsIconFilter)rows=rows.filter(r=>(r.sp.icon||"pin")===allSpotsIconFilter);
 const q=allSpotsQuery.trim().toLowerCase();
 if(q)rows=rows.filter(r=>(r.sp.name||"").toLowerCase().includes(q)||(r.lakeName||"").toLowerCase().includes(q));
 const total=allSpotsRows().length;
 let h='';
 if(!total){
  h='<p class="asEmpty">'+t("noSpotsAnywhere")+'</p>';
  host.innerHTML=h;return;
 }
 h+='<div class="asTools"><input id="allSpotsSearch" type="search" placeholder="'+t("spotSearchPh")+'" value="'+escHtml(allSpotsQuery)+'"></div>';
 h+='<div class="asFilters"><button type="button" data-asfilter="" class="'+(allSpotsFilter?"":"on")+'">'+t("allSpots")+'</button>';
 SPOT_COLORS.forEach(c=>{h+='<button type="button" data-asfilter="'+c.key+'" class="asDot'+(allSpotsFilter===c.key?" on":"")+'" style="background:'+c.hex+'" aria-label="'+c.label+'"></button>'});
 h+='</div>';
 /* Second filter axis: the icon. Combined with colour and search, "red +
    fish + moira" answers itself. */
 h+='<div class="asFilters asIconFilters">';
 SPOT_ICONS.forEach(ic=>{h+='<button type="button" data-asiconfilter="'+ic.key+'" class="asIconChip'+(allSpotsIconFilter===ic.key?" on":"")+'" aria-label="'+ic.label+'">'+spotIconSvg(ic.key,allSpotsIconFilter===ic.key?"#13263C":"#8A99A8",20)+'</button>'});
 h+='</div>';
 h+='<p class="asCount">'+rows.length+" "+(rows.length===1?t("spotOne"):t("spotMany"))+'</p>';
 if(!rows.length){
  h+='<p class="asEmpty">'+t("noSpotsMatch")+'</p>';
  host.innerHTML=h;return;
 }
 /* Grouped by lake, nearest lake first: a hundred markers over ten lakes
    becomes ten headers. Tap a header to fold that lake away. */
 const groups=new Map();
 rows.forEach(r=>{
  if(!groups.has(r.lk))groups.set(r.lk,{lk:r.lk,lakeName:r.lakeName,lake:r.lake,rows:[],km:null});
  const g=groups.get(r.lk);
  g.rows.push(r);
  if(r.km!=null&&(g.km==null||r.km<g.km))g.km=r.km;
 });
 const glist=[...groups.values()].sort((a,b)=>{
  if(a.km!=null&&b.km!=null)return a.km-b.km;
  if(a.km!=null)return -1;
  if(b.km!=null)return 1;
  return a.lakeName.localeCompare(b.lakeName);
 });
 glist.forEach(g=>{
  const folded=!!allSpotsCollapsed[g.lk];
  h+='<button type="button" class="asLakeHead'+(folded?" folded":"")+'" data-asfold="'+escHtml(g.lk)+'">'+
     '<span class="asLakeName">'+escHtml(g.lakeName)+'</span>'+
     '<span class="asLakeMeta">'+g.rows.length+" "+(g.rows.length===1?t("spotOne"):t("spotMany"))+
     (g.km!=null?" \u00b7 "+g.km.toFixed(1)+" km":"")+'</span>'+
     '<span class="asChevron">'+(folded?"\u25b8":"\u25be")+'</span></button>';
  if(folded)return;
  h+='<div class="asList">';
  g.rows.forEach(r=>{
   const hex=(SPOT_COLORS.find(x=>x.key===r.sp.color)||{}).hex||"#D4A017";
   const editing=allSpotsEditing===r.sp.id;
   h+='<div class="asRow'+(editing?" editing":"")+'">';
   h+='<button type="button" class="asMain" data-asopen="'+escHtml(r.lk)+'" data-asid="'+r.sp.id+'"'+(r.lake?"":" disabled")+'>'+
      '<span class="asIcon">'+spotIconSvg(r.sp.icon||"pin",hex,22)+'</span>'+
      '<span class="asMeta"><span class="asName">'+escHtml(r.sp.name)+'</span>'+
      '<span class="asSub">'+(r.km!=null?r.km.toFixed(1)+" km":"")+'</span></span></button>';
   h+='<button type="button" class="asEdit" data-asedit="'+r.sp.id+'" aria-label="Edit">'+
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 19h3l9-9-3-3-9 9zM14 5l3 3"/></svg></button>';
   h+='</div>';
   if(editing){
    h+='<div class="asEditor"><input class="asRename" data-asid="'+r.sp.id+'" data-aslk="'+escHtml(r.lk)+'" maxlength="50" value="'+escHtml(r.sp.name)+'">';
    h+='<div class="asColors">';
    SPOT_COLORS.forEach(c=>{h+='<button type="button" class="asSwatch'+(r.sp.color===c.key?" sel":"")+'" data-ascolor="'+c.key+'" data-asid="'+r.sp.id+'" data-aslk="'+escHtml(r.lk)+'" style="background:'+c.hex+'" aria-label="'+c.label+'"></button>'});
    h+='</div><div class="asIcons">';
    SPOT_ICONS.forEach(ic=>{h+='<button type="button" class="asIconBtn'+((r.sp.icon||"pin")===ic.key?" sel":"")+'" data-asicon="'+ic.key+'" data-asid="'+r.sp.id+'" data-aslk="'+escHtml(r.lk)+'" aria-label="'+ic.label+'">'+spotIconSvg(ic.key,"#5B6B7C",20)+'</button>'});
    h+='</div><div class="asEditBtns">'+
       '<button type="button" class="asSave" data-assave="'+r.sp.id+'" data-aslk="'+escHtml(r.lk)+'">'+t("saveChanges")+'</button>'+
       '<button type="button" class="asDel" data-asdel="'+r.sp.id+'" data-aslk="'+escHtml(r.lk)+'">'+t("deleteSpot")+'</button>'+
       '</div></div>';
   }
  });
  h+='</div>';
 });
 host.innerHTML=h;
}
function updateSpotFields(lk,id,changes){
 const spots=getSpots(lk);
 const sp=spots.find(x=>x.id===id);
 if(!sp)return;
 Object.assign(sp,changes);
 setSpots(lk,spots);
 redrawSpots();
}
document.addEventListener("click",e=>{
 const host=document.getElementById("allSpotsView");
 if(!host||host.hidden||!host.contains(e.target))return;
 const b=e.target.closest("button");
 if(!b)return;
 if(b.hasAttribute("data-asfilter")){
  allSpotsFilter=b.dataset.asfilter||null;renderAllSpots();return;
 }
 if(b.dataset.asiconfilter){
  allSpotsIconFilter=allSpotsIconFilter===b.dataset.asiconfilter?null:b.dataset.asiconfilter;
  renderAllSpots();return;
 }
 if(b.dataset.asfold!==undefined&&b.classList.contains("asLakeHead")){
  allSpotsCollapsed[b.dataset.asfold]=!allSpotsCollapsed[b.dataset.asfold];
  renderAllSpots();return;
 }
 if(b.dataset.asedit){
  allSpotsEditing=allSpotsEditing===b.dataset.asedit?null:b.dataset.asedit;
  renderAllSpots();return;
 }
 if(b.dataset.ascolor){
  updateSpotFields(b.dataset.aslk,b.dataset.asid,{color:b.dataset.ascolor});renderAllSpots();return;
 }
 if(b.dataset.asicon){
  updateSpotFields(b.dataset.aslk,b.dataset.asid,{icon:b.dataset.asicon});renderAllSpots();return;
 }
 if(b.dataset.assave){
  const inp=host.querySelector('.asRename[data-asid="'+b.dataset.assave+'"]');
  const nm=inp&&inp.value.trim();
  if(nm)updateSpotFields(b.dataset.aslk,b.dataset.assave,{name:nm.slice(0,50)});
  allSpotsEditing=null;renderAllSpots();return;
 }
 if(b.dataset.asdel){
  /* Tap-again, as everywhere else destructive in this app. */
  if(b.dataset.armed){
   const lk=b.dataset.aslk;
   setSpots(lk,getSpots(lk).filter(x=>x.id!==b.dataset.asdel));
   setShownSpots(lk,getShownSpots(lk).filter(x=>x!==b.dataset.asdel));
   redrawSpots();allSpotsEditing=null;renderAllSpots();
  }else{b.dataset.armed="1";b.classList.add("armed");b.textContent=t("tapAgain")}
  return;
 }
 const open=b.closest("[data-asopen]");
 if(open){
  const lake=lakeByKey(open.dataset.asopen);
  /* Straight into the lake sheet: depth, regs, stocking and the marker in
     one tap -- the planning case this list exists for. */
  if(lake&&typeof detail==="function")detail(lake);
  return;
 }
},true);
document.addEventListener("input",e=>{
 if(e.target&&e.target.id==="allSpotsSearch"){
  allSpotsQuery=e.target.value;
  const host=document.getElementById("allSpotsView");
  const pos=e.target.selectionStart;
  renderAllSpots();
  const again=document.getElementById("allSpotsSearch");
  if(again){again.focus();try{again.setSelectionRange(pos,pos)}catch(_){}}
 }
});
