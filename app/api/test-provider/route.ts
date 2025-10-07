import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('🚀 [TEST-PROVIDER] Request received:', {
      method: 'POST',
      url: request.url,
      headers: Object.fromEntries(request.headers.entries()),
      body: { ...body, apiKey: body.apiKey ? '[REDACTED]' : undefined }
    });

    const {
      provider,
      apiKey,
      azureEndpoint,
      azureApiVersion,
      azureDeployment,
    } = body;

    const transformedBody = {
      provider_config: {
        provider_type: provider,
        api_key: apiKey,
        endpoint: azureEndpoint,
        api_version: azureApiVersion,
        additional_params: {
          deployment_name: azureDeployment,
        },
      },
    };

    console.log('🌐 [TEST-PROVIDER] Making request to external API:', {
      url: 'https://api.hdl-ai-proteus.tech/test-provider',
      method: 'POST',
      bodyKeys: Object.keys(transformedBody)
    });

    const response = await fetch('https://api.hdl-ai-proteus.tech/test-provider', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(transformedBody),
    });

    console.log('📡 [TEST-PROVIDER] External API response status:', response.status);
    console.log('📡 [TEST-PROVIDER] External API response headers:', Object.fromEntries(response.headers.entries()));

    const data = await response.json();
    console.log('📄 [TEST-PROVIDER] External API response data:', data);

    if (response.ok) {
      console.log('✅ [TEST-PROVIDER] External API returned success');
      return NextResponse.json(data, { status: 200 });
    } else {
      console.log('❌ [TEST-PROVIDER] External API returned error status:', response.status);
      return NextResponse.json(data, { status: response.status });
    }
  } catch (error) {
    console.error('💥 [TEST-PROVIDER] Catch block error:', {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
      type: typeof error
    });
    return NextResponse.json(
      { error: 'Failed to test provider connection' },
      { status: 500 }
    );
  }
}
