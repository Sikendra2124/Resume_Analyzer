import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import fs from 'fs';

export const extractTextFromPDF = async (filePath) => {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const data = await pdfParse(dataBuffer);
        return data.text;
    } catch (error) {
        throw new Error(`Failed to extract text from PDF: ${error.message}`);
    }
};

export const extractTextFromDOCX = async (filePath) => {
    try {
        const result = await mammoth.extractRawText({ path: filePath });
        return result.value;
    } catch (error) {
        throw new Error(`Failed to extract text from DOCX: ${error.message}`);
    }
};

export const extractTextFromResume = async (filePath, fileType) => {
    if (fileType === 'pdf') {
        return await extractTextFromPDF(filePath);
    } else if (fileType === 'docx') {
        return await extractTextFromDOCX(filePath);
    } else {
        throw new Error('Unsupported file type');
    }
};
