// Relative Location headers stay on whatever public host the visitor used, even behind a proxy.
export const redirectTo = (location: string) => new Response(null, { status: 303, headers: { Location: location } });
