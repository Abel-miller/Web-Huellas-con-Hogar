export interface AdoptionRequestInput {
  animalId: string;
  applicantName: string;
  phone: string;
  email: string;
  housingType: string;
  hasOtherPets: boolean;
  petExperience: string;
  message: string;
  consentAccepted: boolean;
}

export interface AdoptionRequestResult {
  trackingCode: string;
}

// TODO(Dev 1 + Dev 2): reemplazar por POST `${NEXT_PUBLIC_API_URL}/adoption-requests`.
// Por ahora simula la respuesta para poder completar el flujo de la interfaz.
export async function submitAdoptionRequest(
  input: AdoptionRequestInput,
): Promise<AdoptionRequestResult> {
  void input;
  await new Promise((resolve) => setTimeout(resolve, 600));
  const code = Math.random().toString(36).slice(2, 8).toUpperCase();
  return { trackingCode: `HCH-${code}` };
}
