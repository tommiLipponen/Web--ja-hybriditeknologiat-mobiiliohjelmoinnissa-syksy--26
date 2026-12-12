import { useState } from "react";
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from "react-native";

type FilterSelectProps = {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
};

function FilterSelect({ label, options, value, onChange }: FilterSelectProps) {
  // Modaalinen lista toimii mobiilissa suurempana ja helpompana valitsimena.
  const [isOpen, setIsOpen] = useState(false);

  function selectOption(option: string) {
    onChange(option);
    setIsOpen(false);
  }

  return (
    <>
      <Text style={styles.selectLabel}>{label}</Text>
      <Pressable
        accessibilityLabel={`${label}: ${value || "Kaikki"}`}
        accessibilityRole="button"
        onPress={() => setIsOpen(true)}
        style={styles.select}
      >
        <Text style={styles.selectValue}>{value || "Kaikki"}</Text>
        <Text style={styles.selectArrow}>▼</Text>
      </Pressable>
      <Modal
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
        transparent
        visible={isOpen}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{label}</Text>
            <Pressable
              onPress={() => selectOption("")}
              style={styles.modalOption}
            >
              <Text
                style={[
                  styles.modalOptionText,
                  value === "" && styles.modalOptionSelected
                ]}
              >
                Kaikki
              </Text>
            </Pressable>
            <FlatList
              data={options}
              keyExtractor={(option) => option}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => selectOption(item)}
                  style={styles.modalOption}
                >
                  <Text
                    style={[
                      styles.modalOptionText,
                      value === item && styles.modalOptionSelected
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              )}
            />
            <Pressable
              onPress={() => setIsOpen(false)}
              style={styles.modalCloseButton}
            >
              <Text style={styles.modalCloseText}>Peruuta</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

type ExerciseFiltersProps = {
  sportFilter: string;
  sportOptions: string[];
  locationFilter: string;
  locationOptions: string[];
  filteredCount: number;
  totalCount: number;
  onSportChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onClear: () => void;
};

export default function ExerciseFilters({
  // Propssit tulevat App.tsx:stä ja callbackit päivittävät sen suodatintilaa.
  sportFilter,
  sportOptions,
  locationFilter,
  locationOptions,
  filteredCount,
  totalCount,
  onSportChange,
  onLocationChange,
  onClear
}: ExerciseFiltersProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Suodata harjoitteita</Text>
      <FilterSelect
        label="Urheilulaji"
        onChange={onSportChange}
        options={sportOptions}
        value={sportFilter}
      />
      <FilterSelect
        label="Paikka"
        onChange={onLocationChange}
        options={locationOptions}
        value={locationFilter}
      />
      <View style={styles.footer}>
        <Text style={styles.resultCount}>
          {filteredCount} / {totalCount} harjoitetta
        </Text>
        <Pressable onPress={onClear} style={styles.clearButton}>
          <Text style={styles.clearButtonText}>Tyhjennä</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#cbd5e1",
    backgroundColor: "#ffffff"
  },
  title: {
    marginBottom: 10,
    color: "#0f172a",
    fontSize: 16,
    fontWeight: "bold"
  },
  selectLabel: {
    marginBottom: 4,
    color: "#475569",
    fontSize: 13,
    fontWeight: "bold"
  },
  select: {
    height: 44,
    marginBottom: 8,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 6,
    backgroundColor: "#f8fafc"
  },
  selectValue: {
    color: "#0f172a"
  },
  selectArrow: {
    color: "#475569",
    fontSize: 12
  },
  modalBackdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#00000088"
  },
  modalContent: {
    width: "100%",
    maxHeight: "70%",
    padding: 16,
    borderRadius: 8,
    backgroundColor: "#ffffff"
  },
  modalTitle: {
    marginBottom: 8,
    color: "#0f172a",
    fontSize: 18,
    fontWeight: "bold"
  },
  modalOption: {
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0"
  },
  modalOptionText: {
    color: "#334155",
    fontSize: 16
  },
  modalOptionSelected: {
    color: "#1d4ed8",
    fontWeight: "bold"
  },
  modalCloseButton: {
    alignItems: "center",
    marginTop: 12,
    paddingVertical: 12
  },
  modalCloseText: {
    color: "#1d4ed8",
    fontWeight: "bold"
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  resultCount: {
    color: "#475569"
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6
  },
  clearButtonText: {
    color: "#1d4ed8",
    fontWeight: "bold"
  }
});
