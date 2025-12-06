import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { code } = await request.json();

    if (!code || typeof code !== 'string') {
      return NextResponse.json(
        { error: 'Code is required' },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        analysis: `# Complexity Analysis (Demo Mode)

**Time Complexity:** Unable to analyze (OpenAI API key not configured)

**Space Complexity:** Unable to analyze (OpenAI API key not configured)

## Setup Instructions

To enable AI-powered analysis:
1. Get an API key from https://platform.openai.com/api-keys
2. Create a \`.env.local\` file in the project root
3. Add: \`OPENAI_API_KEY=your_key_here\`
4. Restart the development server

## Manual Analysis Tips

For now, analyze your code manually:
- Count nested loops for time complexity (nested = multiplication)
- Check for auxiliary data structures for space complexity
- Look for recursive calls (may use O(n) stack space)
`,
      });
    }

    // Call OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are an expert computer scientist specializing in algorithm analysis. Analyze the provided code and give:
1. Time Complexity (best, average, worst case with Big-O notation)
2. Space Complexity
3. Explanation of the analysis
4. Optimization suggestions if applicable
5. Alternative approaches with better complexity if possible

Format your response clearly with headings and code examples where helpful.`,
          },
          {
            role: 'user',
            content: `Analyze this code:\n\n\`\`\`\n${code}\n\`\`\``,
          },
        ],
        temperature: 0.3,
        max_tokens: 1500,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('OpenAI API error:', error);
      return NextResponse.json(
        { error: 'Failed to analyze code. Please check your API key.' },
        { status: 500 }
      );
    }

    const data = await response.json();
    const analysis = data.choices[0]?.message?.content || 'No analysis available';

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error('Error in analyze API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
