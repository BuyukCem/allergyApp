import * as SQLite from 'expo-sqlite';
import i18n from '../i18n/i18n';

// 1. Ouvrir la base de données (elle sera créée automatiquement si elle n'existe pas)
const db = SQLite.openDatabaseSync('allergyApp.db');

export const setupDatabase = () => {
    // 2. Créer la table si elle n'existe pas
    // On stocke les symptomes sous forme de TEXT (JSON stringifié) car SQLite n'a pas de type Array
    db.execSync(`
    CREATE TABLE IF NOT EXISTS daily_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      intensity INTEGER,
      symptoms TEXT, 
      note TEXT
    );
  `);

    db.execSync(`
    CREATE TABLE IF NOT EXISTS symptoms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      icon TEXT NOT NULL,
      color TEXT NOT NULL,
      order_index INTEGER DEFAULT 0
    );
  `);

    // Migration: Check if order_index exists, if not add it
    const tableInfo = db.getAllSync('PRAGMA table_info(symptoms)');
    // @ts-ignore
    const hasOrderIndex = tableInfo.some(col => col.name === 'order_index');
    if (!hasOrderIndex) {
        db.execSync('ALTER TABLE symptoms ADD COLUMN order_index INTEGER DEFAULT 0');
    }

    console.log("Base de données initialisée !");
    seedSymptoms();
};

const seedSymptoms = () => {
    const count = db.getFirstSync('SELECT COUNT(*) as count FROM symptoms');
    // @ts-ignore
    if (count.count === 0) {
        const initialSymptoms = [
            { name: i18n.t('defaultSymptoms.itchyEyes'), icon: 'eye', color: '#FF76A0', order_index: 0 },
            { name: i18n.t('defaultSymptoms.sneezing'), icon: 'water', color: '#76D6FF', order_index: 1 },
            { name: i18n.t('defaultSymptoms.congestion'), icon: 'medical', color: '#A8E6CF', order_index: 2 },
            { name: i18n.t('defaultSymptoms.runnyNose'), icon: 'sunny', color: '#FFD3B6', order_index: 3 },
        ];

        const stmt = db.prepareSync('INSERT INTO symptoms (name, icon, color, order_index) VALUES ($name, $icon, $color, $order_index)');
        try {
            initialSymptoms.forEach(s => {
                stmt.executeSync({ $name: s.name, $icon: s.icon, $color: s.color, $order_index: s.order_index });
            });
            console.log("Symptômes initiaux ajoutés !");
        } finally {
            stmt.finalizeSync();
        }
    }
};

// --- FONCTIONS SYMPTOMES ---

export const getSymptoms = () => {
    return db.getAllSync('SELECT * FROM symptoms ORDER BY order_index ASC');
};

export const addSymptom = (name: string, icon: string, color: string) => {
    // Get the max order_index to append to the end
    const result = db.getFirstSync('SELECT MAX(order_index) as maxOrder FROM symptoms');
    // @ts-ignore
    const nextOrder = (result?.maxOrder ?? -1) + 1;

    db.runSync('INSERT INTO symptoms (name, icon, color, order_index) VALUES (?, ?, ?, ?)', [name, icon, color, nextOrder]);
};

export const deleteSymptom = (id: number) => {
    db.runSync('DELETE FROM symptoms WHERE id = ?', [id]);
};

export const updateSymptom = (id: number, name: string, icon: string, color: string) => {
    db.runSync('UPDATE symptoms SET name = ?, icon = ?, color = ? WHERE id = ?', [name, icon, color, id]);
};

export const updateSymptomOrder = (symptoms: { id: number, order_index: number }[]) => {
    const stmt = db.prepareSync('UPDATE symptoms SET order_index = $order_index WHERE id = $id');
    try {
        db.withTransactionSync(() => {
            symptoms.forEach((s, index) => {
                stmt.executeSync({ $order_index: index, $id: s.id });
            });
        });
    } finally {
        stmt.finalizeSync();
    }
};

// --- FONCTIONS D'ÉCRITURE ---

export const addLog = (intensity: number, symptoms: string[], note: string) => {
    const dateISO = new Date().toISOString(); // Format standard pour trier facilement
    const symptomsJson = JSON.stringify(symptoms); // Exemple: '["Runny Nose", "Itchy Eyes"]'

    const statement = db.prepareSync(
        'INSERT INTO daily_logs (date, intensity, symptoms, note) VALUES ($date, $intensity, $symptoms, $note)'
    );

    try {
        statement.executeSync({
            $date: dateISO,
            $intensity: intensity,
            $symptoms: symptomsJson,
            $note: note
        });
        console.log("Log ajouté avec succès !");
    } finally {
        statement.finalizeSync(); // Toujours fermer pour éviter les fuites de mémoire
    }
};

// --- FONCTIONS DE LECTURE (Pour ton Historique) ---

export const getAllLogs = () => {
    return db.getAllSync('SELECT * FROM daily_logs ORDER BY date DESC');
};

// --- FONCTIONS POUR LES STATS (Le gros avantage de SQL) ---

export const getWeeklyAverage = () => {
    // "Donne moi la moyenne d'intensité des 7 derniers jours"
    const result = db.getFirstSync(`
    SELECT AVG(intensity) as average 
    FROM daily_logs 
    WHERE date >= date('now', '-7 days')
  `);
    // @ts-ignore
    return result?.average || 0;
};

export const checkLogForToday = () => {
    const today = new Date().toISOString().split('T')[0]; // "2023-11-23"
    const result = db.getFirstSync(`
        SELECT * FROM daily_logs 
        WHERE date LIKE '${today}%'
        LIMIT 1
    `);
    return !!result;
};

export const saveUserProfile = (pseudo: string) => {
    console.log("Saving user profile:", pseudo);
    // Placeholder for actual implementation
};

// --- STATS FUNCTIONS ---

export const getWeeklyStats = () => {
    const result = db.getAllSync(`
        SELECT 
            date(date, 'localtime') as day,
            intensity
        FROM daily_logs 
        WHERE date >= date('now', '-7 days', 'localtime')
        ORDER BY date ASC
    `);
    return result;
};


export const getYearlyStats = () => {
    // Get data grouped by month for the current year
    const result = db.getAllSync(`
        SELECT 
            strftime('%m', date) as month,
            AVG(intensity) as avgIntensity
        FROM daily_logs 
        WHERE date >= date('now', 'start of year')
        GROUP BY month
        ORDER BY date ASC
    `);
    return result;
};

export const getTopSymptom = (period: 'week' | 'month' | 'year') => {
    let dateFilter = '';
    switch (period) {
        case 'week':
            dateFilter = "date >= date('now', '-7 days')";
            break;
        case 'month':
            dateFilter = "date >= date('now', 'start of month')";
            break;
        case 'year':
            dateFilter = "date >= date('now', 'start of year')";
            break;
    }

    const logs = db.getAllSync(`SELECT symptoms FROM daily_logs WHERE ${dateFilter}`);

    // Count symptom occurrences
    const symptomCounts: { [key: string]: number } = {};
    logs.forEach((log: any) => {
        if (log.symptoms) {
            const symptoms = JSON.parse(log.symptoms);
            symptoms.forEach((symptom: string) => {
                symptomCounts[symptom] = (symptomCounts[symptom] || 0) + 1;
            });
        }
    });

    // Find the most frequent symptom
    let topSymptom = { name: '', count: 0 };
    Object.entries(symptomCounts).forEach(([name, count]) => {
        if (count > topSymptom.count) {
            topSymptom = { name, count };
        }
    });

    return topSymptom;
};

export const getAverageIntensity = (period: 'week' | 'month' | 'year') => {
    let dateFilter = '';
    switch (period) {
        case 'week':
            dateFilter = "date >= date('now', '-7 days')";
            break;
        case 'month':
            dateFilter = "date >= date('now', 'start of month')";
            break;
        case 'year':
            dateFilter = "date >= date('now', 'start of year')";
            break;
    }

    const result = db.getFirstSync(`
        SELECT AVG(intensity) as average 
        FROM daily_logs 
        WHERE ${dateFilter}
    `);

    // @ts-ignore
    return result?.average || 0;
};

// --- EXPORT FUNCTIONS ---

export const exportDataToCSV = (): string => {
    try {
        // Get all data
        const logs = db.getAllSync('SELECT * FROM daily_logs ORDER BY date DESC');
        const symptoms = db.getAllSync('SELECT * FROM symptoms ORDER BY order_index ASC');

        // Create CSV content
        let csv = '';

        // Symptoms section
        csv += 'SYMPTOMES / SYMPTOMS\n';
        csv += 'ID,Nom / Name,Icone / Icon,Couleur / Color,Ordre / Order\n';
        symptoms.forEach((symptom: any) => {
            csv += `${symptom.id},"${symptom.name}",${symptom.icon},${symptom.color},${symptom.order_index}\n`;
        });

        csv += '\n';

        // Daily logs section
        csv += 'SUIVIS QUOTIDIENS / DAILY LOGS\n';
        csv += 'ID,Date,Intensite / Intensity,Symptomes / Symptoms,Note / Note\n';
        logs.forEach((log: any) => {
            const symptomsArray = log.symptoms ? JSON.parse(log.symptoms) : [];
            const symptomsStr = symptomsArray.join('; ');
            const noteStr = log.note ? log.note.replace(/"/g, '""') : ''; // Escape quotes
            csv += `${log.id},${log.date},${log.intensity},"${symptomsStr}","${noteStr}"\n`;
        });

        return csv;
    } catch (error) {
        console.error('Error exporting data to CSV:', error);
        throw error;
    }
};
