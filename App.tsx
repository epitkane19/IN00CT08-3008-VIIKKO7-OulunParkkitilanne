import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import CountryFlag from "react-native-country-flag";


type CarPark = { 
    id: string; 
    name: string; 
    spacesAvailable: number; 
    maxCapacity: number; 
};

export default function App() {
  const [language, setLanguage] = useState<"fi" | "en">("fi")
  const [data, setData] = useState<CarPark[] | null>(null);

  const translations = {
    en: {
      title: "Oulu Parking",
      subtitle: "Real-time parking availability",
      spacesAvailable: "spaces available",
    },
    fi: {
      title: "Oulun Parkkitilanne",
      subtitle: "Reaaliaikainen pysäköintitilanne",
      spacesAvailable: "vapaata paikkaa",
    }
  };

  function switchLanguage() {
    setLanguage(prev => (prev === "fi" ? "en" : "fi"))
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`https://api.oulunliikenne.fi/proxy/graphql`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            query: `
              {
                carParks {
                  id
                  name
                  spacesAvailable
                  maxCapacity
                } 
              }
            `
          })
        });

        const json = await response.json();
        setData(json.data.carParks)


      } catch (error) {
        console.error('Error fetching parking data:', error)
        }
    }
    fetchData();
    
  }, []);

  if (!data) return <Text>Loading...</Text>;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{translations[language].title}</Text>
          <Text style={styles.subtitle}>{translations[language].subtitle}</Text>
        </View>
      <TouchableOpacity onPress={switchLanguage}>
        <CountryFlag
          isoCode={language === "fi" ? "gb" : "fi"}
          size={32}
        />
      </TouchableOpacity>
    </View>

    <View style={styles.infocontainer}>
      {data.map((p) => (
        <View key={p.id} style={styles.row}>
          <Text style={styles.infotext}>
            {p.name}: {p.spacesAvailable}/{p.maxCapacity} {translations[language].spacesAvailable}
          </Text>
        </View>
      ))}
    </View>
  </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#252323',
    paddingTop: 60,
    paddingHorizontal: 20
  },
  header: {
    flexDirection: 'row', 
    justifyContent: 'space-between',
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#ffffff' 
  },
  subtitle: { 
    fontSize: 16, 
    color: '#ffffff', 
    marginTop: 4 
  },
  infocontainer: {
  flex: 1,
  backgroundColor: '#fff',
  alignItems: 'center',
  justifyContent: 'flex-start',
  borderTopWidth: 1,
  borderColor: '#ffffff',
  marginTop: 10,
  },
  row: {
  width: "100%",
  paddingVertical: 10,
  paddingHorizontal: 15,
  borderBottomWidth: 1,
  borderColor: "#cacaca",
  },
  infotext: {
    fontSize: 16, 
    color: '#000000', 
    marginTop: 4 
  },
});
