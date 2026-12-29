import Turox from "~/layouts/Turox";
import turox_gate from "~/assets/brama-100.png";
import {useEffect, useState} from "react";
import { turox_gate_path } from "~/routes.js";
import FingerprintJS from '@fingerprintjs/fingerprintjs';

export default function Index({gate_visible, illumination}) {
    const [visitorId, setVisitorId] = useState(null);

    useEffect(() => {
        const keywordInput = document.getElementById('keyword');
        if (keywordInput) {
            keywordInput.focus();
        }

        const identify = async () => {
            const fp = await FingerprintJS.load();
            const result = await fp.get();
            setVisitorId(result.visitorId);

            // Wysyłamy ID urządzenia. Serwer połączy to z zombie_tokenem z sesji (z Pixela)
            // Nie oczekujemy tutaj żadnych danych zwrotnych o userach (bezpieczeństwo!)
            fetch('/turox/gate/identify', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')
                },
                body: JSON.stringify({ visitor_id: result.visitorId })
            });
        };

        identify();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const keyword = document.getElementById('keyword').value;
        
        fetch(turox_gate_path(), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')
            },
            body: JSON.stringify({ keyword: keyword })
        })
        .then(response => response.json())
        .then(data => {
            if (data.redirect) {
                window.location.href = data.redirect;
            }
        });
    };

    return (
    <Turox>
        <img
            src={`/turox/eye.png?t=${new Date().getTime()}`}
            style={{ display: 'none' }}
            alt=""
        />
        <div className="relative flex items-center justify-center min-h-screen">
            {gate_visible && (
                <img src={turox_gate} alt="Brama Tuptusia" style={{ opacity: illumination }}/>
            )}
            <div className="absolute top-[38%] left-[47%]">
                <form onSubmit={handleSubmit}>
                    <input id="keyword" type="password" name="keyword" className='w-[5em] border-0 bg-transparent text-center outline-none focus:outline-none focus:border-0 focus:ring-0'/>
                </form>
            </div>
        </div>
    </Turox>
  );
}
