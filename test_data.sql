-- Test data for AllergyApp Statistics
-- This will insert 60 days of varied symptom logs (2 months)
-- Run this in your Expo app to populate the database with test data

-- Clear existing logs (optional, uncomment if you want to start fresh)
-- DELETE FROM daily_logs;

-- October 2024 logs (31 days)
INSERT INTO daily_logs (date, intensity, symptoms, note) VALUES 
  ('2024-10-01T10:00:00.000Z', 3, '["Itchy Eyes"]', 'Mild morning symptoms'),
  ('2024-10-02T11:30:00.000Z', 5, '["Itchy Eyes", "Sneezing"]', 'Pollen count high today'),
  ('2024-10-03T09:15:00.000Z', 4, '["Sneezing"]', 'Better than yesterday'),
  ('2024-10-04T14:20:00.000Z', 6, '["Itchy Eyes", "Congestion"]', 'Stuffy nose all day'),
  ('2024-10-05T08:45:00.000Z', 7, '["Itchy Eyes", "Sneezing", "Congestion"]', 'Worst day this week'),
  ('2024-10-06T12:00:00.000Z', 4, '["Runny Nose"]', 'Rainy day helped'),
  ('2024-10-07T10:30:00.000Z', 3, '["Itchy Eyes"]', 'Much better'),
  ('2024-10-08T15:00:00.000Z', 5, '["Sneezing", "Runny Nose"]', 'Moderate symptoms'),
  ('2024-10-09T09:00:00.000Z', 6, '["Itchy Eyes", "Congestion"]', 'Indoor allergens?'),
  ('2024-10-10T11:00:00.000Z', 8, '["Itchy Eyes", "Sneezing", "Congestion", "Runny Nose"]', 'All symptoms today'),
  ('2024-10-11T13:30:00.000Z', 5, '["Congestion"]', 'Just congestion'),
  ('2024-10-12T10:15:00.000Z', 4, '["Itchy Eyes", "Sneezing"]', 'Light symptoms'),
  ('2024-10-13T08:00:00.000Z', 2, '["Itchy Eyes"]', 'Very mild'),
  ('2024-10-14T16:00:00.000Z', 6, '["Sneezing", "Runny Nose"]', 'Sneezing fits'),
  ('2024-10-15T12:30:00.000Z', 7, '["Itchy Eyes", "Congestion"]', 'Bad congestion'),
  ('2024-10-16T09:45:00.000Z', 5, '["Itchy Eyes", "Sneezing"]', 'Morning allergies'),
  ('2024-10-17T14:15:00.000Z', 4, '["Runny Nose"]', 'Just runny nose'),
  ('2024-10-18T11:20:00.000Z', 6, '["Itchy Eyes", "Congestion", "Runny Nose"]', 'Triple trouble'),
  ('2024-10-19T10:00:00.000Z', 3, '["Sneezing"]', 'Few sneezes only'),
  ('2024-10-20T15:30:00.000Z', 5, '["Itchy Eyes"]', 'Eyes very itchy'),
  ('2024-10-21T09:30:00.000Z', 7, '["Itchy Eyes", "Sneezing", "Congestion"]', 'Hard to breathe'),
  ('2024-10-22T13:00:00.000Z', 6, '["Congestion", "Runny Nose"]', 'Nose issues'),
  ('2024-10-23T10:45:00.000Z', 4, '["Itchy Eyes", "Sneezing"]', 'Getting better'),
  ('2024-10-24T12:15:00.000Z', 5, '["Sneezing"]', 'Lots of sneezing'),
  ('2024-10-25T08:30:00.000Z', 8, '["Itchy Eyes", "Sneezing", "Congestion", "Runny Nose"]', 'Terrible day'),
  ('2024-10-26T14:45:00.000Z', 6, '["Itchy Eyes", "Congestion"]', 'Still bad'),
  ('2024-10-27T11:30:00.000Z', 4, '["Runny Nose"]', 'Improving'),
  ('2024-10-28T09:15:00.000Z', 3, '["Itchy Eyes"]', 'Much better'),
  ('2024-10-29T15:20:00.000Z', 5, '["Sneezing", "Runny Nose"]', 'Moderate again'),
  ('2024-10-30T10:00:00.000Z', 6, '["Itchy Eyes", "Congestion"]', 'Congested'),
  ('2024-10-31T12:45:00.000Z', 4, '["Itchy Eyes", "Sneezing"]', 'Halloween sniffles');

-- November 2024 logs (30 days)
INSERT INTO daily_logs (date, intensity, symptoms, note) VALUES 
  ('2024-11-01T09:00:00.000Z', 5, '["Itchy Eyes", "Runny Nose"]', 'New month, same symptoms'),
  ('2024-11-02T11:15:00.000Z', 6, '["Sneezing", "Congestion"]', 'Indoor air quality?'),
  ('2024-11-03T10:30:00.000Z', 4, '["Itchy Eyes"]', 'Light day'),
  ('2024-11-04T14:00:00.000Z', 7, '["Itchy Eyes", "Sneezing", "Congestion"]', 'Quite bad today'),
  ('2024-11-05T08:45:00.000Z', 5, '["Congestion", "Runny Nose"]', 'Nose problems'),
  ('2024-11-06T12:30:00.000Z', 3, '["Itchy Eyes"]', 'Better'),
  ('2024-11-07T09:20:00.000Z', 6, '["Itchy Eyes", "Sneezing"]', 'Morning allergies'),
  ('2024-11-08T15:15:00.000Z', 8, '["Itchy Eyes", "Sneezing", "Congestion", "Runny Nose"]', 'Everything at once'),
  ('2024-11-09T10:50:00.000Z', 5, '["Sneezing"]', 'Just sneezing'),
  ('2024-11-10T13:00:00.000Z', 4, '["Itchy Eyes", "Runny Nose"]', 'Watery eyes'),
  ('2024-11-11T11:30:00.000Z', 6, '["Congestion"]', 'Very stuffy'),
  ('2024-11-12T09:45:00.000Z', 7, '["Itchy Eyes", "Sneezing", "Congestion"]', 'Bad combination'),
  ('2024-11-13T14:20:00.000Z', 5, '["Itchy Eyes", "Sneezing"]', 'Moderate symptoms'),
  ('2024-11-14T10:15:00.000Z', 3, '["Runny Nose"]', 'Just slight runny nose'),
  ('2024-11-15T12:00:00.000Z', 4, '["Itchy Eyes"]', 'Eyes irritated'),
  ('2024-11-16T08:30:00.000Z', 6, '["Sneezing", "Congestion"]', 'Breathing difficult'),
  ('2024-11-17T15:45:00.000Z', 7, '["Itchy Eyes", "Congestion", "Runny Nose"]', 'Multiple symptoms'),
  ('2024-11-18T11:00:00.000Z', 5, '["Itchy Eyes", "Sneezing"]', 'Typical day'),
  ('2024-11-19T09:30:00.000Z', 4, '["Sneezing"]', 'Few sneezes'),
  ('2024-11-20T13:15:00.000Z', 6, '["Itchy Eyes", "Congestion"]', 'Congested again'),
  ('2024-11-21T10:45:00.000Z', 8, '["Itchy Eyes", "Sneezing", "Congestion", "Runny Nose"]', 'Worst day this month'),
  ('2024-11-22T14:30:00.000Z', 5, '["Runny Nose"]', 'Just runny'),
  ('2024-11-23T09:00:00.000Z', 3, '["Itchy Eyes"]', 'Very light'),
  ('2024-11-24T11:45:00.000Z', 6, '["Itchy Eyes", "Sneezing", "Congestion"]', 'Current symptoms'),
  ('2024-11-25T12:20:00.000Z', 4, '["Sneezing"]', 'Not too bad'),
  ('2024-11-26T10:30:00.000Z', 5, '["Itchy Eyes", "Runny Nose"]', 'Watery eyes and nose'),
  ('2024-11-27T15:00:00.000Z', 7, '["Congestion", "Runny Nose"]', 'Nose completely blocked'),
  ('2024-11-28T09:15:00.000Z', 6, '["Itchy Eyes", "Sneezing"]', 'Morning symptoms'),
  ('2024-11-29T13:45:00.000Z', 4, '["Itchy Eyes"]', 'Just eyes today'),
  ('2024-11-30T11:30:00.000Z', 5, '["Sneezing", "Runny Nose"]', 'End of month');

-- Summary of test data:
-- Total: 61 days of logs
-- Intensity range: 2-8 (good variety)
-- All 4 symptoms represented: Itchy Eyes, Sneezing, Congestion, Runny Nose
-- Various combinations from single to all symptoms
-- Notes provide context for each day
