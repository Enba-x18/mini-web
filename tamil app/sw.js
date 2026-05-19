// ==============================
// SERVICE WORKER
// ==============================

// INSTALL

self.addEventListener(

    "install",

    (event) => {

        console.log(
        "Service Worker Installed"
        );

        self.skipWaiting();
    }
);

// ACTIVATE

self.addEventListener(

    "activate",

    (event) => {

        console.log(
        "Service Worker Activated"
        );

        return self.clients.claim();
    }
);

// FETCH

self.addEventListener(

    "fetch",

    (event) => {

        event.respondWith(

            fetch(event.request)

            .catch(() => {

                return new Response(

                    "No Internet Connection",

                    {

                        headers: {

                            "Content-Type":
                            "text/plain"

                        }
                    }
                );
            })
        );
    }
);