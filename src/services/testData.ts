import * as SQLite from 'expo-sqlite';

// Get database instance
const db = SQLite.openDatabaseSync('allergyApp.db');

/**
 * Inserts test data for statistics testing
 * This creates a full year of varied symptom logs (2025)
 * WARNING: This will add data to your database. Run only for testing!
 */
export const insertTestData = () => {
    console.log('Inserting test data...');

    const symptomsList = ['Itchy Eyes', 'Sneezing', 'Congestion', 'Runny Nose'];
    const notesList = [
        'Mild morning symptoms', 'Pollen count high today', 'Better than yesterday',
        'Stuffy nose all day', 'Worst day this week', 'Rainy day helped',
        'Much better', 'Moderate symptoms', 'Indoor allergens?',
        'All symptoms today', 'Just congestion', 'Light symptoms',
        'Very mild', 'Sneezing fits', 'Bad congestion',
        'Morning allergies', 'Just runny nose', 'Triple trouble',
        'Few sneezes only', 'Eyes very itchy', 'Hard to breathe',
        'Nose issues', 'Getting better', 'Lots of sneezing',
        'Terrible day', 'Still bad', 'Improving',
        'Halloween sniffles', 'New month, same symptoms', 'Indoor air quality?',
        'Light day', 'Quite bad today', 'Nose problems',
        'Better', 'Everything at once', 'Just sneezing',
        'Watery eyes', 'Very stuffy', 'Bad combination',
        'Eyes irritated', 'Breathing difficult', 'Multiple symptoms',
        'Typical day', 'Congested again', 'Worst day this month',
        'Just runny', 'Very light', 'Current symptoms',
        'Not too bad', 'Watery eyes and nose', 'Nose completely blocked',
        'Morning symptoms', 'Just eyes today', 'End of month'
    ];

    const generateRandomLog = (date: Date) => {
        // Random intensity between 1 and 10, weighted towards 3-7
        const r = Math.random();
        let intensity;
        if (r < 0.2) intensity = Math.floor(Math.random() * 3) + 1; // 1-3
        else if (r < 0.8) intensity = Math.floor(Math.random() * 4) + 4; // 4-7
        else intensity = Math.floor(Math.random() * 3) + 8; // 8-10

        // Random symptoms (1 to 3)
        const numSymptoms = Math.floor(Math.random() * 3) + 1;
        const shuffled = [...symptomsList].sort(() => 0.5 - Math.random());
        const selectedSymptoms = shuffled.slice(0, numSymptoms);

        // Random note
        const note = notesList[Math.floor(Math.random() * notesList.length)];

        return {
            date: date.toISOString(),
            intensity,
            symptoms: selectedSymptoms,
            note
        };
    };

    const testLogs: { date: string; intensity: number; symptoms: string[]; note: string; }[] = [];
    const startDate = new Date('2025-01-01T10:00:00.000Z');
    const endDate = new Date('2025-12-31T10:00:00.000Z');

    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        // 90% chance to have a log on any given day
        if (Math.random() > 0.1) {
            testLogs.push(generateRandomLog(new Date(d)));
        }
    }

    try {
        db.withTransactionSync(() => {
            const stmt = db.prepareSync(
                'INSERT INTO daily_logs (date, intensity, symptoms, note) VALUES ($date, $intensity, $symptoms, $note)'
            );

            testLogs.forEach(log => {
                stmt.executeSync({
                    $date: log.date,
                    $intensity: log.intensity,
                    $symptoms: JSON.stringify(log.symptoms),
                    $note: log.note
                });
            });

            stmt.finalizeSync();
        });

        console.log(`✅ Successfully inserted ${testLogs.length} test logs!`);
        return true;
    } catch (error) {
        console.error('❌ Error inserting test data:', error);
        return false;
    }
};

/**
 * Clears all logs from the database
 * WARNING: This will delete all your symptom logs!
 */
export const clearAllLogs = () => {
    try {
        db.runSync('DELETE FROM daily_logs');
        console.log('✅ All logs cleared!');
        return true;
    } catch (error) {
        console.error('❌ Error clearing logs:', error);
        return false;
    }
};
