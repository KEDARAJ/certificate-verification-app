import React, { useState, useRef } from 'react';

const App = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isVerified, setIsVerified] = useState(false);
  const [isOriginal, setIsOriginal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      setIsVerified(false);
    }
  };

  const verifyCertificate = async () => {
    if (!uploadedFile) return;
    
    setIsProcessing(true);
    
    // Simulate verification (50% chance of being original)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // For demo: if filename contains "vtu" or "original", mark as original
    const isOriginalDoc = uploadedFile.name.toLowerCase().includes('vtu') || 
                         uploadedFile.name.toLowerCase().includes('original');
    
    setIsOriginal(isOriginalDoc);
    setIsVerified(true);
    setIsProcessing(false);
  };

  const resetVerification = () => {
    setUploadedFile(null);
    setIsVerified(false);
    setIsOriginal(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f3f4f6', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ 
        backgroundColor: 'white', 
        padding: '40px', 
        borderRadius: '16px', 
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        width: '500px',
        maxWidth: '90%'
      }}>
        <h1 style={{ 
          textAlign: 'center', 
          fontSize: '28px', 
          fontWeight: 'bold', 
          marginBottom: '30px',
          color: '#1f2937'
        }}>
          Certificate Verification
        </h1>

        {!uploadedFile ? (
          <div 
            style={{ 
              border: '2px dashed #d1d5db', 
              borderRadius: '12px', 
              padding: '40px', 
              textAlign: 'center',
              cursor: 'pointer'
            }}
            onClick={() => fileInputRef.current?.click()}
          >
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📁</div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
              Upload Certificate
            </h3>
            <p style={{ color: '#6b7280', marginBottom: '16px' }}>
              Click to select PDF, JPG, PNG, or TIFF file
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.tiff"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
          </div>
        ) : (
          <div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              padding: '16px',
              backgroundColor: '#f9fafb',
              borderRadius: '8px',
              marginBottom: '20px'
            }}>
              <div>
                <div style={{ fontWeight: '600', color: '#1f2937' }}>{uploadedFile.name}</div>
                <div style={{ color: '#6b7280', fontSize: '14px' }}>
                  {(uploadedFile.size / 1024).toFixed(1)} KB
                </div>
              </div>
              <button 
                onClick={resetVerification}
                style={{ 
                  color: '#3b82f6', 
                  background: 'none', 
                  border: 'none', 
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                Clear
              </button>
            </div>

            <button
              onClick={verifyCertificate}
              disabled={isProcessing}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: isProcessing ? 'not-allowed' : 'pointer',
                opacity: isProcessing ? 0.7 : 1
              }}
            >
              {isProcessing ? 'Verifying...' : 'Verify Certificate'}
            </button>
          </div>
        )}

        {isProcessing && (
          <div style={{ 
            textAlign: 'center', 
            marginTop: '20px', 
            padding: '20px',
            backgroundColor: '#f9fafb',
            borderRadius: '8px'
          }}>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              border: '4px solid #e5e7eb', 
              borderTopColor: '#3b82f6',
              borderRadius: '50%',
              margin: '0 auto 16px',
              animation: 'spin 1s linear infinite'
            }}></div>
            <div style={{ fontWeight: '600', color: '#1f2937' }}>Processing...</div>
            <div style={{ color: '#6b7280', fontSize: '14px' }}>
              Checking if this document is original
            </div>
          </div>
        )}

        {isVerified && (
          <div style={{ 
            textAlign: 'center', 
            marginTop: '30px',
            padding: '30px',
            backgroundColor: isOriginal ? '#dcfce7' : '#fee2e2',
            border: isOriginal ? '2px solid #22c55e' : '2px solid #ef4444',
            borderRadius: '12px'
          }}>
            <div style={{ 
              fontSize: '60px', 
              marginBottom: '16px'
            }}>
              {isOriginal ? '✅' : '❌'}
            </div>
            <div style={{ 
              fontSize: '24px', 
              fontWeight: 'bold',
              color: isOriginal ? '#16a34a' : '#dc2626',
              marginBottom: '8px'
            }}>
              {isOriginal ? 'ORIGINAL' : 'NOT CORRECT'}
            </div>
            <div style={{ 
              color: isOriginal ? '#166534' : '#991b1b',
              fontSize: '16px'
            }}>
              {isOriginal 
                ? 'This document is verified as original' 
                : 'This document is not correct'
              }
            </div>
          </div>
        )}

        <style>
          {`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>
    </div>
  );
};

export default App;
