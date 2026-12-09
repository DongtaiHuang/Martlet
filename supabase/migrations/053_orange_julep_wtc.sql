-- Two more places: Gibeau Orange Julep (food) and the World Trade Centre Montréal (activity).
-- Coordinates are from OpenStreetMap (© OpenStreetMap contributors, ODbL). Added once
-- (`on conflict do nothing`), so re-running never overwrites later moderator edits (ADR 0057, ADR 0059).
begin;

insert into public.places (id, name, kind, description, address, latitude, longitude) values
  ('orange-julep', 'Gibeau Orange Julep', 'food', 'The giant orange on Décarie: the frothy Orange Julep drink, hot dogs and poutine.', '7700 Boulevard Décarie', 45.495717, -73.656785),
  ('world-trade-centre-montreal', 'World Trade Centre Montréal', 'activity', 'A glass-roofed indoor street on the old Ruelle des Fortifications, with a piece of the Berlin Wall. Part of the underground city.', '747 Rue du Square-Victoria', 45.502244, -73.560449)
on conflict (id) do nothing;

commit;
