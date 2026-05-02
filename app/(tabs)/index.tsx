import { useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type Status = 'not checked' | 'pass' | 'fail';

type InspectionItem = {
  id: string;
  label: string;
  status: Status;
};

const inspectionOneItems = [
  'Adjustment of machine',
  'Cleanliness of machine',
  'Door adjustment',
  'Front panel mounting and equipment',
  'Tightening of nuts and screws',
  'Wiring in housing and door',
  'Grounding connections',
  'Roof / top light',
  'Alarm unit',
];

const inspectionTwoItems = [
  'Tightening of nuts and screws',
  'Grounding connections',
  'Wiring in housing and doors',
  'ACM check',
  'Power supply check',
  'SBC computer check',
  'Main PCB check',
  'Coin acceptor check',
  'Battery check',
  'MVA tower check',
  'Coin box check',
  'BNR check',
  'Ticket processing system',
  'Plastic card processing system',
  'Door / housing setting',
  'Labels and accessories',
];

function createItems(items: string[]): InspectionItem[] {
  return items.map((label, index) => ({
    id: `${index}-${label}`,
    label,
    status: 'not checked',
  }));
}

export default function HomeScreen() {
  const [orderNumber, setOrderNumber] = useState('');
  const [tester, setTester] = useState('');
  const [activeInspection, setActiveInspection] = useState<'one' | 'two'>('one');
  const [inspectionOne, setInspectionOne] = useState(createItems(inspectionOneItems));
  const [inspectionTwo, setInspectionTwo] = useState(createItems(inspectionTwoItems));
  const [notes, setNotes] = useState('');

  const currentItems = activeInspection === 'one' ? inspectionOne : inspectionTwo;
  const setCurrentItems = activeInspection === 'one' ? setInspectionOne : setInspectionTwo;

  const passed = currentItems.filter((item) => item.status === 'pass').length;
  const failed = currentItems.filter((item) => item.status === 'fail').length;
  const remaining = currentItems.filter((item) => item.status === 'not checked').length;

  const overallStatus =
    failed > 0 ? 'Needs Review' : remaining > 0 ? 'In Progress' : 'Inspection Passed';

  function updateStatus(id: string, status: Status) {
    setCurrentItems(
      currentItems.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  }

  function resetCurrentInspection() {
    if (activeInspection === 'one') {
      setInspectionOne(createItems(inspectionOneItems));
    } else {
      setInspectionTwo(createItems(inspectionTwoItems));
    }
    setNotes('');
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>ST71 QA Inspection Helper</Text>
      <Text style={styles.subtitle}>
        Sample mobile checklist based on ST71 mechanical inspection workflow.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Serial Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter serial number"
          value={orderNumber}
          onChangeText={setOrderNumber}
        />

        <Text style={styles.label}>QA Technician</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter QA technician name"
          value={tester}
          onChangeText={setTester}
        />
      </View>

      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tabButton, activeInspection === 'one' && styles.activeTab]}
          onPress={() => setActiveInspection('one')}
        >
          <Text
            style={[
              styles.tabText,
              activeInspection === 'one' && styles.activeTabText,
            ]}
          >
            Inspection 1
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabButton, activeInspection === 'two' && styles.activeTab]}
          onPress={() => setActiveInspection('two')}
        >
          <Text
            style={[
              styles.tabText,
              activeInspection === 'two' && styles.activeTabText,
            ]}
          >
            Inspection 2
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Current Summary</Text>
        <Text style={styles.summaryText}>Passed: {passed}</Text>
        <Text style={styles.summaryText}>Failed: {failed}</Text>
        <Text style={styles.summaryText}>Remaining: {remaining}</Text>
        <Text
          style={[
            styles.statusText,
            failed > 0
              ? styles.needsReview
              : remaining > 0
              ? styles.inProgress
              : styles.passed,
          ]}
        >
          Overall Status: {overallStatus}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        Mechanical Inspection {activeInspection === 'one' ? '1' : '2'}
      </Text>

      <FlatList
        data={currentItems}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <Text style={styles.itemText}>{item.label}</Text>

            <View style={styles.statusRow}>
              <TouchableOpacity
                style={[
                  styles.statusButton,
                  item.status === 'not checked' && styles.notCheckedButton,
                ]}
                onPress={() => updateStatus(item.id, 'not checked')}
              >
                <Text style={styles.statusButtonText}>Open</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.statusButton,
                  item.status === 'pass' && styles.passButton,
                ]}
                onPress={() => updateStatus(item.id, 'pass')}
              >
                <Text style={styles.statusButtonText}>Pass</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.statusButton,
                  item.status === 'fail' && styles.failButton,
                ]}
                onPress={() => updateStatus(item.id, 'fail')}
              >
                <Text style={styles.statusButtonText}>Fail</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={styles.card}>
        <Text style={styles.label}>Inspection Notes</Text>
        <TextInput
          style={[styles.input, styles.notesInput]}
          placeholder="Enter notes, defects, or follow-up actions..."
          value={notes}
          onChangeText={setNotes}
          multiline
        />
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={resetCurrentInspection}>
        <Text style={styles.resetButtonText}>Reset Current Inspection</Text>
      </TouchableOpacity>

      <View style={styles.footerSpace} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef3f8',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#102a43',
    marginTop: 40,
  },
  subtitle: {
    fontSize: 15,
    color: '#486581',
    marginTop: 8,
    marginBottom: 18,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#243b53',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 14,
  },
  notesInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  tabRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#d9e2ec',
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#2563eb',
  },
  tabText: {
    fontWeight: '700',
    color: '#334e68',
  },
  activeTabText: {
    color: '#ffffff',
  },
  summaryCard: {
    backgroundColor: '#102a43',
    borderRadius: 16,
    padding: 16,
    marginBottom: 18,
  },
  summaryTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  summaryText: {
    color: '#d9e2ec',
    fontSize: 15,
    marginBottom: 3,
  },
  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },
  passed: {
    color: '#86efac',
  },
  inProgress: {
    color: '#fde68a',
  },
  needsReview: {
    color: '#fca5a5',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#102a43',
    marginBottom: 12,
  },
  itemCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  itemText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statusButton: {
    flex: 1,
    backgroundColor: '#94a3b8',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  notCheckedButton: {
    backgroundColor: '#64748b',
  },
  passButton: {
    backgroundColor: '#16a34a',
  },
  failButton: {
    backgroundColor: '#dc2626',
  },
  statusButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: '#0f172a',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 6,
  },
  resetButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footerSpace: {
    height: 40,
  },
});