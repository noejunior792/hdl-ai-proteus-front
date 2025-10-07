import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('🚀 [GENERATE] Request received:', {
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
      circuitName,
      prompt,
    } = body;

    const transformedBody = {
      prompt,
      circuit_name: circuitName,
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

    console.log('🌐 [GENERATE] Making request to external API:', {
      url: 'https://api.hdl-ai-proteus.tech/generate',
      method: 'POST',
      bodyKeys: Object.keys(transformedBody)
    });

    const response = await fetch('https://api.hdl-ai-proteus.tech/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(transformedBody),
    });

    console.log('📡 [GENERATE] External API response status:', response.status);
    console.log('📡 [GENERATE] External API response headers:', Object.fromEntries(response.headers.entries()));

    if (response.ok) {
      console.log('✅ [GENERATE] External API returned success, processing blob...');
      const blob = await response.blob();
      console.log('📁 [GENERATE] Blob size:', blob.size, 'bytes');

      const headers = new Headers();
      headers.set('Content-Type', 'application/octet-stream');
      headers.set('Content-Disposition', `attachment; filename="${body.circuitName}.pdsprj"`);

      const hdlLanguage = response.headers.get('X-HDL-Language');
      const providerUsed = response.headers.get('X-Provider-Used');
      const compilationSuccess = response.headers.get('X-Compilation-Success');

      console.log('🏷️ [GENERATE] Metadata headers:', {
        hdlLanguage,
        providerUsed,
        compilationSuccess
      });

      if (hdlLanguage) headers.set('X-HDL-Language', hdlLanguage);
      if (providerUsed) headers.set('X-Provider-Used', providerUsed);
      if (compilationSuccess) headers.set('X-Compilation-Success', compilationSuccess);

      console.log('✅ [GENERATE] Returning successful response with blob');
      return new NextResponse(blob, {
        status: 200,
        headers
      });
    } else {
      console.log('❌ [GENERATE] External API returned error status:', response.status);
      const data = await response.json();
      console.log('❌ [GENERATE] Error response data:', data);
      return NextResponse.json(data, { status: response.status });
    }
  } catch (error) {
    console.error('💥 [GENERATE] Catch block error:', {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
      type: typeof error
    });
    return NextResponse.json(
      { error: 'Failed to generate HDL circuit' },
      { status: 500 }
    );
  }
}
