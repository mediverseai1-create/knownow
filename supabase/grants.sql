-- Table privileges. Needed on projects that do not expose new tables to the API roles automatically.
grant usage on schema public to anon, authenticated, service_role;
grant all on profiles, documents, chunks, answers, questionnaires, questionnaire_items, payments, contact_messages to service_role;
revoke all on profiles, documents, chunks, answers, questionnaires, questionnaire_items, payments, contact_messages from anon, authenticated;
grant select on profiles, payments to authenticated;
grant update (full_name, company) on profiles to authenticated;
grant select, insert, delete on documents, chunks, answers, questionnaires, questionnaire_items to authenticated;
grant execute on function match_chunks(text, int) to authenticated;
