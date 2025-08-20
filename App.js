import React, { useState } from "react";
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, Modal, Pressable } from "react-native";

export default function App() {
  const [selectedHero, setSelectedHero] = useState(null);

  const heroes = [
    {
      id: "1",
      nome: "Tobey Maguire",
      descricao: "O clássico Homem-Aranha da trilogia original, com cenas icônicas e nostalgia para os fãs.",
      imagem: require("./assets/tobey.jpg"),
    },
    {
      id: "2",
      nome: "Andrew Garfield",
      descricao: "O Homem-Aranha mais emotivo, famoso por sua química com Gwen Stacy e cenas intensas.",
      imagem: require("./assets/andrew.jpg"),
    },
    {
      id: "3",
      nome: "Tom Holland",
      descricao: "O Homem-Aranha mais jovem do MCU, conhecido por seu jeito engraçado e ligação com os Vingadores.",
      imagem: require("./assets/tom.jpg"),
    },
    {
      id: "4",
      nome: "Miles Morales",
      descricao: "O Homem-Aranha animado do Aranhaverso, jovem cheio de estilo e música, representando diversidade.",
      imagem: require("./assets/miles.jpg"),
    },

    {
      id: "5",
      nome: "Gwen Stacy",
      descricao: "A Spider-Gwen do Aranhaverso, forte, independente e parceira incrível do Miles.",
      imagem: require("./assets/gwen.webp"),
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Escolha seu Homem-Aranha 🕷️</Text>

      <FlatList
        data={heroes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => setSelectedHero(item)}>
            <View style={styles.card}>
              <Image source={item.imagem} style={styles.image} />
              <Text style={styles.name}>{item.nome}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Modal para exibir descrição */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={selectedHero !== null}
        onRequestClose={() => setSelectedHero(null)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {selectedHero && (
              <>
                <Image source={selectedHero.imagem} style={styles.modalImage} />
                <Text style={styles.modalName}>{selectedHero.nome}</Text>
                <Text style={styles.modalDescricao}>{selectedHero.descricao}</Text>
              </>
            )}
            <Pressable style={styles.buttonClose} onPress={() => setSelectedHero(null)}>
              <Text style={styles.buttonText}>Fechar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0d0d",
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    marginBottom: 15,
    alignItems: "center",
    padding: 10,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 10,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.8)",
  },
  modalContent: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
  },
  modalImage: {
    width: 200,
    height: 200,
    borderRadius: 12,
    marginBottom: 15,
  },
  modalName: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  modalDescricao: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  buttonClose: {
    backgroundColor: "#e63946",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
