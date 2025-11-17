import React, { useState } from 'react';
import { Download, Upload, Database, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { exportDataToJSON, importDataFromJSON } from '../utils/supabase/migration';
import { toast } from 'sonner@2.0.3';

export function DataManagement() {
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [importStatus, setImportStatus] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleExport = async () => {
    try {
      setIsExporting(true);
      const data = await exportDataToJSON();
      
      // Create blob and download
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `payplan-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast.success('Data exported successfully!');
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export data');
    } finally {
      setIsExporting(false);
    }
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setIsImporting(true);
      setImportStatus(null);

      const text = await file.text();
      const data = JSON.parse(text);

      // Validate data structure
      if (!data.version || !data.data) {
        throw new Error('Invalid file format');
      }

      const result = await importDataFromJSON(data);

      if (result.success) {
        setImportStatus({
          success: true,
          message: `Successfully imported: ${result.migratedItems.join(', ')}`,
        });
        toast.success('Data imported successfully! Please refresh the page.');
      } else {
        setImportStatus({
          success: false,
          message: `Import completed with errors: ${result.errors.join(', ')}`,
        });
        toast.error('Import completed with some errors');
      }
    } catch (error) {
      console.error('Import error:', error);
      setImportStatus({
        success: false,
        message: 'Failed to import data. Please check the file format.',
      });
      toast.error('Failed to import data');
    } finally {
      setIsImporting(false);
      // Reset file input
      event.target.value = '';
    }
  };

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center gap-3 mb-4">
        <Database className="w-6 h-6 text-primary" />
        <div>
          <h3 className="text-xl text-foreground">Data Management</h3>
          <p className="text-sm text-muted-foreground">
            Export your data for backup or import from a previous backup
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Export */}
        <Button
          onClick={handleExport}
          disabled={isExporting}
          className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {isExporting ? (
            <>
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              Exporting...
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              Export Data
            </>
          )}
        </Button>

        {/* Import */}
        <div className="relative">
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            disabled={isImporting}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
            id="import-file"
          />
          <Button
            disabled={isImporting}
            className="w-full flex items-center gap-2"
            variant="outline"
            asChild
          >
            <label htmlFor="import-file" className="cursor-pointer">
              {isImporting ? (
                <>
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Importing...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  Import Data
                </>
              )}
            </label>
          </Button>
        </div>
      </div>

      {/* Import Status */}
      {importStatus && (
        <Alert
          className={
            importStatus.success
              ? 'border-primary bg-primary/10'
              : 'border-red-500 bg-red-500/10'
          }
        >
          {importStatus.success ? (
            <CheckCircle2 className="h-4 w-4 text-primary" />
          ) : (
            <AlertCircle className="h-4 w-4 text-red-500" />
          )}
          <AlertDescription className="text-foreground">
            {importStatus.message}
          </AlertDescription>
        </Alert>
      )}

      {/* Info */}
      <div className="mt-4 p-4 bg-secondary/30 rounded-lg">
        <p className="text-xs text-muted-foreground">
          <strong>Note:</strong> Exported files contain all your income, expenses,
          budget categories, and goals. Keep backups in a safe place. Importing will
          merge with existing data (duplicates may occur).
        </p>
      </div>
    </Card>
  );
}
