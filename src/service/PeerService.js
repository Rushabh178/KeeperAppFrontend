class PeerService {
  // Ensure peer is defined correctly
  constructor() {
    if (!this.peer) {
      this.peer = new RTCPeerConnection({
        iceServers: [
          {
            urls: [
              "stun:stun.l.google.com:19302",
              "stun:global.stun.twilio.com:3478",
            ],
          },
        ],
      });
    }
  }

  // Get WebRTC offer
  async getOffer() {
    const offer = await this.peer.createOffer();
    await this.peer.setLocalDescription(new RTCSessionDescription(offer));
    return offer;
  }

  // Get WebRTC answer from a given offer
  async getAnswer(offer) {
    await this.peer.setRemoteDescription(new RTCSessionDescription(offer));
    const answer = await this.peer.createAnswer();
    await this.peer.setLocalDescription(new RTCSessionDescription(answer));
    return answer;
  }

  // Set the remote answer
  async setRemoteAnswer(answer) {
    await this.peer.setRemoteDescription(new RTCSessionDescription(answer));
  }

  // Add tracks (e.g., video/audio) to the peer connection
  addTrack(stream) {
    stream.getTracks().forEach(track => {
      this.peer.addTrack(track, stream);
    });
  }

  // Handle incoming tracks (from the remote peer)
  onTrack(callback) {
    this.peer.ontrack = (event) => {
      callback(event.streams[0]);
    };
  }

  // Handle ICE candidates (Network info)
  onIceCandidate(callback) {
    this.peer.onicecandidate = (event) => {
      if (event.candidate) {
        callback(event.candidate);
      }
    };
  }

  // Add an ICE candidate to the peer connection
  async addIceCandidate(candidate) {
    if (candidate) {
      await this.peer.addIceCandidate(candidate);
    }
  }

  // Close the peer connection and stop all tracks
  close() {
    this.peer.getSenders().forEach((s) => s.track && s.track.stop());
    this.peer.getTransceivers().forEach((t) => t.stop());
    this.peer.close();
  }
}

// Exporting PeerService as a singleton
export default new PeerService();
