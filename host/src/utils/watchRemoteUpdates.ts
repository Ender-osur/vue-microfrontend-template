interface RemoteTimestamp {
  updatedAt: number;
}

export function watchRemote(remoteName: string, remoteUrl: string): void {
  let lastUpdate: number | null = null;

  async function checkUpdate(): Promise<void> {
    try {
      const res = await fetch(`${remoteUrl}/remote-timestamp?_=${Date.now()}`, {
        cache: "no-store",
      });
      const data: RemoteTimestamp = await res.json();

      if (lastUpdate && data.updatedAt !== lastUpdate) {
        console.log(`${remoteName} ha sido actualizado, recargando....`);
        window.location.reload();
      }

      lastUpdate = data.updatedAt;
    } catch (err) {
      console.warn(`No se pudo contactar con ${remoteName}`, err);
    }
  }

  setInterval(checkUpdate, 3000);
}

