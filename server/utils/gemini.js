import axios from 'axios';

const GEMINI_API_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models';

export const analyzeResumeWithGemini = async (resumeText, jobDescription) => {
    try {
        const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
        const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

        // Validate API key
        if (!GEMINI_API_KEY) {
            throw new Error('GEMINI_API_KEY is not defined in environment variables');
        }

        // Truncate very long texts to avoid token limits
        const maxLength = 10000;
        const truncatedResume = resumeText.length > maxLength
            ? resumeText.substring(0, maxLength) + '\n[... text truncated ...]'
            : resumeText;
        const truncatedJob = jobDescription.length > maxLength
            ? jobDescription.substring(0, maxLength) + '\n[... text truncated ...]'
            : jobDescription;

        const prompt = `You are an expert resume analyzer. Analyze the following resume against the job description and provide a structured JSON response.

RESUME:
${truncatedResume}

JOB DESCRIPTION:
${truncatedJob}

Return ONLY a valid JSON object (no markdown, no explanation) with this exact structure:
{
  "matchScore": 75,
  "atsScore": 82,
  "missingSkills": ["skill1", "skill2"],
  "keywordGaps": ["keyword1", "keyword2"],
  "suggestions": ["suggestion1", "suggestion2"],
  "formatIssues": ["issue1"]
}`;

        const payload = {
            contents: [
                {
                    parts: [
                        {
                            text: prompt,
                        },
                    ],
                },
            ],
        };

        console.log(`Sending request to Gemini API with model: ${GEMINI_MODEL}`);

        const response = await axios.post(
            `${GEMINI_API_BASE_URL}/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
            payload,
            {
                headers: {
                    'Content-Type': 'application/json',
                },
                timeout: 30000, // 30 second timeout
            }
        );

        // Extract the text response from Gemini
        if (!response.data.candidates || !response.data.candidates[0] || !response.data.candidates[0].content) {
            throw new Error('Invalid response format from Gemini API');
        }

        let responseText = response.data.candidates[0].content.parts[0].text;

        // Clean up the response (remove markdown code blocks if present)
        responseText = responseText.trim()
            .replace(/```json\n?/g, '')
            .replace(/```\n?/g, '')
            .replace(/^```/g, '')
            .replace(/```$/g, '');

        console.log('Gemini response:', responseText.substring(0, 200));

        // Parse the JSON response
        let analysisResult;
        try {
            analysisResult = JSON.parse(responseText);
        } catch (parseError) {
            console.error('Failed to parse Gemini response:', responseText);
            throw new Error('Gemini returned invalid JSON: ' + parseError.message);
        }

        // Validate the response structure
        if (
            typeof analysisResult.matchScore !== 'number' ||
            typeof analysisResult.atsScore !== 'number' ||
            !Array.isArray(analysisResult.missingSkills) ||
            !Array.isArray(analysisResult.keywordGaps) ||
            !Array.isArray(analysisResult.suggestions) ||
            !Array.isArray(analysisResult.formatIssues)
        ) {
            throw new Error('Invalid response structure from Gemini: missing required fields');
        }

        // Ensure scores are within bounds
        analysisResult.matchScore = Math.max(0, Math.min(100, analysisResult.matchScore));
        analysisResult.atsScore = Math.max(0, Math.min(100, analysisResult.atsScore));

        return analysisResult;
    } catch (error) {
        console.error('Gemini API error:', {
            message: error.message,
            status: error.response?.status,
            statusText: error.response?.statusText,
            data: error.response?.data,
        });

        throw new Error(`Failed to analyze resume with Gemini: ${error.message}`);
    }
}
