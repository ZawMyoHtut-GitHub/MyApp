import * as FileSystem from 'expo-file-system/legacy';
import * as ImageManipulator from 'expo-image-manipulator';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, Text, View } from 'react-native';
import DocumentScanner from 'react-native-document-scanner-plugin';

import { styles } from './scanner.styles';

type Mode = 'Auto' | 'Original' | 'Grayscale' | 'Black & White' | 'Enhance';
const modes: Mode[] = ['Auto', 'Original', 'Grayscale', 'Black & White', 'Enhance'];

async function outputName(directory: string, index: number) {
  const date = new Date().toISOString().slice(0, 10);
  let sequence = index + 1;
  let name = `scan_${date}_${String(sequence).padStart(3, '0')}.jpg`;
  while ((await FileSystem.getInfoAsync(`${directory}${name}`)).exists) {
    sequence += 1;
    name = `scan_${date}_${String(sequence).padStart(3, '0')}.jpg`;
  }
  return name;
}

export default function ScannerScreen() {
  const [pages, setPages] = useState<string[]>([]);
  const [selected, setSelected] = useState(0);
  const [mode, setMode] = useState<Mode>('Auto');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scan = useCallback(async () => {
    setBusy(true);
    setError(null);
    try {
      const result = await DocumentScanner.scanDocument({ maxNumDocuments: 20, croppedImageQuality: 90 });
      if (result.scannedImages?.length) setPages((current) => [...current, ...(result.scannedImages ?? [])]);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The scanner could not be opened.');
    } finally {
      setBusy(false);
    }
  }, []);

  const save = useCallback(async () => {
    if (!pages.length || !FileSystem.documentDirectory) return;
    setBusy(true);
    try {
      const directory = `${FileSystem.documentDirectory}scans/`;
      await FileSystem.makeDirectoryAsync(directory, { intermediates: true });
      for (let index = 0; index < pages.length; index += 1) {
        const info = await ImageManipulator.manipulateAsync(pages[index], [{ resize: { width: 2200 } }], {
          compress: 0.82,
          format: ImageManipulator.SaveFormat.JPEG,
        });
        await FileSystem.copyAsync({ from: info.uri, to: `${directory}${await outputName(directory, index)}` });
        if (info.uri !== pages[index]) await FileSystem.deleteAsync(info.uri, { idempotent: true });
      }
      Alert.alert('Scans saved', `${pages.length} optimized image${pages.length === 1 ? '' : 's'} saved in the app.`);
      setPages([]);
      router.back();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The scans could not be saved.');
    } finally {
      setBusy(false);
    }
  }, [pages]);

  if (!pages.length) {
    return (
      <View style={styles.container}>
        <View style={styles.header}><Pressable onPress={() => router.back()}><Text style={styles.headerButtonText}>Close</Text></Pressable><Text style={styles.title}>Document scanner</Text><View style={styles.headerButton} /></View>
        <View style={styles.content}>
          <Text style={styles.helper}>Place the whole page inside the frame. The scanner detects all four corners, removes the background, and corrects perspective.</Text>
          <View style={styles.frame} />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <Pressable style={styles.scanButton} disabled={busy} onPress={scan}><Text style={styles.scanButtonText}>{busy ? 'Opening scanner…' : 'Scan document'}</Text></Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}><Pressable onPress={() => setPages([])}><Text style={styles.headerButtonText}>Retake</Text></Pressable><Text style={styles.title}>Preview · {pages.length} page{pages.length === 1 ? '' : 's'}</Text><Pressable onPress={save}><Text style={styles.headerButtonText}>Save</Text></Pressable></View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.pageStrip}>{pages.map((page, index) => <Pressable key={`${page}-${index}`} onPress={() => setSelected(index)}><Image source={{ uri: page }} style={[styles.thumb, selected === index && styles.selectedThumb]} /></Pressable>)}</View>
        <Image source={{ uri: pages[selected] }} resizeMode="contain" style={styles.previewImage} />
        <View style={styles.controls}><View style={styles.modeRow}>{modes.map((item) => <Pressable key={item} onPress={() => setMode(item)} style={[styles.mode, mode === item && styles.selectedMode]}><Text style={[styles.modeText, mode === item && styles.selectedModeText]}>{item}</Text></Pressable>)}</View><View style={styles.actions}><Pressable style={styles.secondaryButton} onPress={() => setPages((current) => current.filter((_, index) => index !== selected))}><Text style={styles.secondaryText}>Delete page</Text></Pressable><Pressable style={styles.secondaryButton} onPress={scan}><Text style={styles.secondaryText}>Add page</Text></Pressable><Pressable style={styles.scanButton} onPress={save}><Text style={styles.scanButtonText}>Save images</Text></Pressable></View></View>
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </ScrollView>
    </View>
  );
}
