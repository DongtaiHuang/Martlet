-- Codify the live places (ADR 0059): the 47 places students suggested and moderators
-- approved on the live database (after 038's seed list), so a rebuilt database has them too.
-- Taken from the live database on 2026-11-28. `suggested_by` isn't copied: those student
-- accounts don't exist in a fresh database. Added once (`on conflict do nothing`), so re-running
-- never overwrites later moderator edits. Run after 038.
begin;

insert into public.places (id, name, kind, description, address, latitude, longitude) values
  -- food
  ('chez-bong-92f008', 'Chez Bong', 'food', '', '', 45.5080845412097, -73.5596720460172),
  ('chimaek-gana-7dc1f4', 'Chimaek Gana', 'food', '', '', 45.4946420136097, -73.5811247495829),
  ('delice-oriental-d9d34e', 'Delice Oriental', 'food', '', '', 45.4928775199913, -73.5801104744675),
  ('dynastie-3face5', 'Dynastie', 'food', '', '', 45.5073688493008, -73.5598977127854),
  ('flamme-de-sichuan-d95651', 'Flamme de Sichuan', 'food', '', '', 45.496960337359, -73.5768553617793),
  ('gyubee-41b85a', 'Gyubee', 'food', '', '', 45.4931220296081, -73.5797423255867),
  ('haidilao-49e11a', 'Haidilao', 'food', '', '', 45.4988194224493, -73.573861985545),
  ('happy-lamb-hot-pot-4753d3', 'Happy Lamb Hot Pot', 'food', '', '', 45.5075265277316, -73.5602275334464),
  ('harmonie-4a9ca2', 'Harmonie', 'food', '', '', 45.5070926345322, -73.5608415609024),
  ('japote-2fa356', 'Japote', 'food', '', '', 45.5027759745283, -73.5750460597685),
  ('kalbi-bbq-9e862b', 'Kalbi BBQ', 'food', '', '', 45.5080626473019, -73.5596060818852),
  ('kanbei-4a1aaf', 'Kanbei', 'food', '', '', 45.498657426281, -73.5725371539621),
  ('katsuya-a834a2', 'Katsuya', 'food', '', '', 45.4949155340102, -73.5804653917082),
  ('kim-fung-ba5da8', 'Kim Fung', 'food', '', '', 45.5074162462491, -73.5613801697926),
  ('kim-galbi-661d1a', 'Kim Galbi', 'food', '', '', 45.4947936666433, -73.5812939653207),
  ('la-soupiere-malatang-40be94', 'La Soupiere Malatang', 'food', '', '', 45.4936199456286, -73.5791780007173),
  ('lam-kee-a5899a', 'Lam Kee', 'food', '', '', 45.5083671081743, -73.5602731103693),
  ('liuyishou-ff9339', 'Liuyishou', 'food', '', '', 45.4966175504535, -73.5749140293584),
  ('manga-bistro-a361e9', 'Manga Bistro', 'food', '', '', 45.4930814113344, -73.5797282141449),
  ('opiano-6014a7', 'Opiano', 'food', '', '', 45.5018364730112, -73.5769777260791),
  ('ruby-rouge-8dcffe', 'Ruby Rouge', 'food', '', '', 45.5073314690569, -73.5598305728656),
  ('time-out-market-66aca5', 'Time Out Market', 'food', '', '', 45.5033233496886, -73.5713982499259),
  -- park
  ('angrignon-park-a90c66', 'Angrignon Park', 'park', '', '', 45.4422463392686, -73.6023290082763),
  ('arthur-therrien-park-96590e', 'Arthur-Therrien Park', 'park', '', '', 45.465381282494, -73.560787746327),
  ('dieppe-park-178e9e', 'Dieppe Park', 'park', '', '', 45.4938648220333, -73.543360123977),
  ('jean-drapeau-park-21f0f6', 'Jean-Drapeau Park', 'park', '', '', 45.5123563775499, -73.5331963474145),
  ('king-george-park-a5d8ce', 'King George Park', 'park', '', '', 45.4845079572581, -73.604184062334),
  ('lower-field-1b9653', 'Lower Field', 'park', '', '', 45.5042167061589, -73.5763279875035),
  ('montreal-olympic-park-f6312f', 'Montreal Olympic Park', 'park', '', '', 45.5575336949978, -73.5505659997715),
  ('mount-royal-park-f4fe9b', 'Mount Royal Park', 'park', '', '', 45.5054188669116, -73.588245390677),
  ('st-patrick-s-park-faf288', 'St-Patrick''s Park', 'park', '', '', 45.488969071094, -73.5575209488134),
  ('summit-park-0fea4f', 'Summit Park', 'park', '', '', 45.491432874379, -73.6046403626969),
  ('upper-field-08442a', 'Upper Field', 'park', '', '', 45.5053808070528, -73.5795665155514),
  ('westmount-park-aed9a5', 'Westmount Park', 'park', '', '', 45.4815588835559, -73.5973151517315),
  -- museum
  ('barbie-expo-10b962', 'Barbie Expo', 'museum', '', '', 45.5009757346691, -73.5737542320085),
  ('montreal-museum-of-fine-arts-30cbbf', 'Montreal Museum of Fine Arts', 'museum', '', '', 45.4984238911826, -73.5794114750699),
  -- activity
  ('biodome-cabf1f', 'Biodome', 'activity', '', '', 45.5596469748199, -73.5500822561573),
  ('bomb-squad-bbc645', 'Bomb Squad', 'activity', '', '', 45.4984270499941, -73.5777829038516),
  ('botanical-garden-7e6a18', 'Botanical Garden', 'activity', '', '', 45.5586020402063, -73.5575438977851),
  ('casino-3ef574', 'Casino', 'activity', '', '', 45.5054278674445, -73.5257908475481),
  ('eaton-center-ad94e4', 'Eaton Center', 'activity', '', '', 45.5030523960231, -73.5710082954756),
  ('la-ronde-239c92', 'La Ronde', 'activity', '', '', 45.5252268214107, -73.5342623602491),
  ('les-trois-monkeys-816b54', 'Les Trois Monkeys', 'activity', '', '', 45.5005610327082, -73.5735262347263),
  ('prison-island-c5ddee', 'Prison Island', 'activity', '', '', 45.4985405195034, -73.5748741631926),
  ('sandbox-vr-79bbe1', 'Sandbox VR', 'activity', '', '', 45.498483970311, -73.5746593958022),
  ('scotia-bank-cinema-cc923f', 'Scotia Bank Cinema', 'activity', '', '', 45.5009699767593, -73.5722870913901),
  ('sports-de-combats-c93d11', 'Sports de Combats', 'activity', '', '', 45.5260874471198, -73.5953710596977)
on conflict (id) do nothing;

commit;
