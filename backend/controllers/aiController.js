// @desc    Handle pet first-aid questions via mock AI
// @route   POST /api/ai/chat
export const handleAiChat = async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ reply: "Please provide a message." });
    }

    // Mock generative AI response based on keywords
    const lowerMessage = message.toLowerCase();
    let reply = "I'm a local AI assistant. I can help with pet first-aid (e.g., bleeding, poison, heatstroke), or guide you on finding nearby hospitals, adoption, and reporting strays.";

    if (lowerMessage === "hi" || lowerMessage === "hello" || lowerMessage.includes("hey")) {
      reply = "Hello! I'm your JeevSeva Pet Assistant. I can help you with pet first aid tips, finding nearby hospitals, or guiding you on how to adopt or report strays.";
    } else if (lowerMessage.includes("hospital") || lowerMessage.includes("clinic") || lowerMessage.includes("vet") || lowerMessage.includes("near") || lowerMessage.includes("doctor")) {
      reply = "Need medical help? You can find an interactive map of verified nearby veterinary clinics and rescue centers by clicking on 'Directory' in the top navigation bar.";
    } else if (lowerMessage.includes("adopt") || lowerMessage.includes("buy")) {
      reply = "Looking for a new furry friend? Visit our 'Adoptions' page to browse rescued pets waiting for a loving home!";
    } else if (lowerMessage.includes("report") || lowerMessage.includes("stray") || lowerMessage.includes("found")) {
      reply = "Spotted a stray or injured animal? Please go to the 'Report Emergency' page to drop a map pin and instantly alert our volunteer network.";
    } else if (lowerMessage.includes("volunteer") || lowerMessage.includes("help") || lowerMessage.includes("join")) {
      reply = "We love our volunteers! You can register as a Volunteer to start accepting rescue tasks right in your neighborhood.";
    } else if (lowerMessage.includes("bleed") || lowerMessage.includes("cut")) {
      reply = "If the pet is bleeding, apply direct pressure with a clean cloth. Do NOT use a tourniquet unless advised by a vet. Keep the pet calm and warm.";
    } else if (lowerMessage.includes("poison") || lowerMessage.includes("chocolate") || lowerMessage.includes("toxin")) {
      reply = "If you suspect poisoning, do NOT induce vomiting unless a vet tells you to. Try to identify what the pet ate and call an emergency vet line immediately.";
    } else if (lowerMessage.includes("seizure") || lowerMessage.includes("shaking")) {
      reply = "Clear the area around the pet so they don't hurt themselves. Do not try to hold the pet's tongue. Note the duration of the seizure and contact a vet.";
    } else if (lowerMessage.includes("choke") || lowerMessage.includes("breathing")) {
      reply = "Check the mouth to try and remove the object safely. If not, you may need to perform a modified Heimlich. Seek emergency care immediately.";
    } else if (lowerMessage.includes("heat") || lowerMessage.includes("summer") || lowerMessage.includes("panting")) {
      reply = "For heatstroke, move the pet to a cool area. Wet their fur with cool (not cold) water. Do NOT use ice. Visit a vet immediately.";
    }

    // Simulate network delay
    setTimeout(() => {
      res.json({ reply });
    }, 1000);

  } catch (error) {
    res.status(500).json({ reply: "Error processing the request." });
  }
};
