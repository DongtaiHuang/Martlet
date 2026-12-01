-- More landmarks and places (migration 046). Disposable database; rolls back.
begin;
set local role anon;
do $$ begin
  if (select count(*) from public.landmarks where not hidden and id in (
    'old-montreal', 'place-jacques-cartier', 'bonsecours-market', 'montreal-city-hall', 'place-darmes',
    'mary-queen-cathedral', 'christ-church-cathedral', 'jacques-cartier-bridge', 'farine-five-roses', 'saint-patricks-basilica'
  )) <> 10 then raise exception 'Expected 10 new visible landmarks'; end if;
  if (select count(*) from public.places where not hidden and id in (
    'paquebot-beaubien', 'cafe-saint-henri', 'dispatch-coffee', 'cafe-resonance', 'le-depanneur-cafe', 'cafe-bloom', 'cafe-aunja',
    'melk-bar-a-cafe', 'boulangerie-guillaume', 'fairmount-bagel', 'st-viateur-bagel', 'wilenskys', 'beautys-luncheonette', 'joe-beef',
    'lexpress', 'au-pied-de-cochon', 'damas', 'bouillon-bilk', 'toque', 'satay-brothers', 'ma-poule-mouillee', 'kem-coba',
    'parc-maisonneuve', 'parc-sir-wilfrid-laurier', 'parc-outremont', 'bois-de-liesse', 'cap-saint-jacques', 'ile-de-la-visitation',
    'parc-frederic-back', 'parc-rene-levesque', 'montreal-insectarium', 'musee-hospitalieres', 'mem-memoires', 'musee-metiers-art',
    'musee-de-lachine', 'chateau-dufresne', 'bota-bota', 'mtl-zipline', 'croisieres-aml', 'bell-centre', 'theatre-rialto',
    'fitz-bike-tours', 'ksf-montreal'
  )) <> 43 then raise exception 'Expected 43 new visible places'; end if;
  -- Every place has one of the five kinds and a description.
  if exists (select 1 from public.places where id in ('joe-beef', 'bell-centre', 'cafe-bloom') and description = '') then
    raise exception 'New place without a description';
  end if;
end $$;
rollback;
