// Copyright © 2026 Wayne Davies. Free software under the GNU General Public License, version 3 or later.
// SPDX-License-Identifier: GPL-3.0-or-later. See LICENSE in the project root.

import Foundation
import Network

/// Bonjour: the computers with the desktop app open (`_tes-sync._tcp`), browsed for a few seconds and each
/// resolved to an address. iOS asks once to let the app find devices on the local network.
struct FoundComputer: Encodable {
  let name: String
  let host: String
  let port: Int
}

/// Bonjour: the computers with the desktop app open (`_tes-sync._tcp`), browsed for a few seconds with
/// Network's NWBrowser, each then connected to once to learn its address. iOS asks once to let the app find
/// devices on the local network.
class SyncFinder {
  private var browser: NWBrowser?
  private var conns: [NWConnection] = []
  private var found: [FoundComputer] = []
  private let q = DispatchQueue(label: "tes.syncfinder")
  /// Called when the first computer's address is known.
  private var done: (() -> Void)?

  func find(_ cb: @escaping ([FoundComputer]) -> Void) {
    q.async {
      self.found = []
      self.conns = []
      let b = NWBrowser(for: .bonjour(type: "_tes-sync._tcp", domain: "local."), using: .tcp)
      self.browser = b
      b.stateUpdateHandler = { st in
        if case .failed(let e) = st { NSLog("tes-native: Bonjour browse failed: %@", "\(e)") }
        if case .waiting(let e) = st { NSLog("tes-native: Bonjour browse waiting: %@", "\(e)") }
      }
      b.browseResultsChangedHandler = { results, _ in
        for r in results {
          guard case .service(let name, _, _, _) = r.endpoint else { continue }
          if self.conns.contains(where: { $0.endpoint == r.endpoint }) { continue }
          NSLog("tes-native: Bonjour found %@", name)
          // Connected to once, to learn the address it resolves to; then closed.
          let c = NWConnection(to: r.endpoint, using: .tcp)
          self.conns.append(c)
          c.stateUpdateHandler = { cs in
            if case .ready = cs {
              if case .hostPort(let host, let port)? = c.currentPath?.remoteEndpoint {
                var h = "\(host)"
                if let pct = h.firstIndex(of: "%") { h = String(h[..<pct]) }
                self.found.removeAll { $0.name == name }
                self.found.append(FoundComputer(name: name, host: h, port: Int(port.rawValue)))
                self.done?()
                self.done = nil
              }
              c.cancel()
            } else if case .failed = cs {
              c.cancel()
            }
          }
          c.start(queue: self.q)
        }
      }
      b.start(queue: self.q)
      // Answered a moment after the first computer is found (others on the network have time to show),
      // or after six seconds: longer than before, as the first search can wait on the permission prompt.
      var answered = false
      let answer = {
        if answered { return }
        answered = true
        b.cancel()
        self.conns.forEach { $0.cancel() }
        cb(self.found)
      }
      self.done = { self.q.asyncAfter(deadline: .now() + 1) { answer() } }
      self.q.asyncAfter(deadline: .now() + 6) { answer() }
    }
  }
}
