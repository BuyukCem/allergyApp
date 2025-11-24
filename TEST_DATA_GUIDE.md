# Guide d'utilisation des données de test

## 📊 Données de test créées

J'ai créé un jeu de données de test complet avec **61 jours de logs** (Octobre et Novembre 2024) pour tester vos statistiques.

## 🎯 Caractéristiques des données

- **61 logs** répartis sur 2 mois
- **Intensité variée** : de 2 à 8 (sur l'échelle 0-10)
- **Tous les symptômes** : Itchy Eyes, Sneezing, Congestion, Runny Nose
- **Combinaisons variées** : 1 à 4 symptômes simultanés
- **Notes descriptives** pour chaque jour

## 💾 Fichiers créés

1. **[test_data.sql](file:///Users/buyukcem/Documents/Project/AllergyApp/test_data.sql)** : Requêtes SQL brutes
2. **[testData.ts](file:///Users/buyukcem/Documents/Project/AllergyApp/src/services/testData.ts)** : Fonctions TypeScript pour insérer/supprimer les données

## 🚀 Comment utiliser

### Méthode 1 : Avec TypeScript (Recommandé)

Ajoutez un bouton temporaire dans votre écran Settings :

```typescript
import { insertTestData, clearAllLogs } from '../services/testData';

// Dans votre SettingsScreen.tsx
<TouchableOpacity onPress={insertTestData}>
  <Text>Insert Test Data</Text>
</TouchableOpacity>

<TouchableOpacity onPress={clearAllLogs}>
  <Text>Clear All Logs</Text>
</TouchableOpacity>
```

### Méthode 2 : Directement dans database.ts

Ajoutez temporairement à la fin de `setupDatabase()` :

```typescript
import { insertTestData } from './testData';

// À la fin de setupDatabase()
// insertTestData(); // Décommentez pour charger les données
```

### Méthode 3 : Console Expo

Dans le terminal Expo, vous pouvez importer et exécuter :

```javascript
import { insertTestData } from './src/services/testData';
insertTestData();
```

## 📈 Ce que vous pourrez tester

### Vue Hebdomadaire (Week)
- Derniers 7 jours de données
- Graphique jour par jour
- Top symptom et moyenne précise

### Vue Mensuelle (Month)  
- Données agrégées par semaine
- ~4 semaines visibles
- Tendances du mois

### Vue Annuelle (Year)
- Données d'octobre et novembre
- Agrégation par mois
- Vision sur 2 mois

## 📊 Statistiques attendues

Avec ces données, vous devriez observer :

**Top Symptom** : "Itchy Eyes" (apparaît 54 fois sur 61 jours)
**Average Intensity** : ~5.2 (Moderate)
**Jours avec tous les symptômes** : 4 jours (intensité 8)
**Jours légers** : 9 jours (intensité 2-3)

## ⚠️ Avertissements

> [!WARNING]
> `insertTestData()` ajoute 61 logs à votre base. Si vous l'exécutez plusieurs fois, vous aurez des doublons !

> [!CAUTION]
> `clearAllLogs()` supprime **TOUS** vos logs. Utilisez avec précaution !

## 🧪 Workflow de test recommandé

1. Ouvrez l'app et allez dans Stats → Vous verrez "No Data Yet"
2. Exécutez `insertTestData()`
3. Rechargez l'écran Stats → Vous verrez le graphique et les statistiques
4. Testez Week / Month / Year
5. Vérifiez que les données correspondent
6. Quand terminé : `clearAllLogs()` pour nettoyer
