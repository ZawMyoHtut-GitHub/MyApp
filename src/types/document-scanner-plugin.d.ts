declare module 'react-native-document-scanner-plugin' {
  type ScanOptions = {
    maxNumDocuments?: number;
    croppedImageQuality?: number;
  };

  const DocumentScanner: {
    scanDocument(options?: ScanOptions): Promise<{ scannedImages?: string[] }>;
  };

  export default DocumentScanner;
}
