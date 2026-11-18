async function getBuildTime() {
    'use cache';
    return new Date().toISOString();
}

export default async function ServerDemo() {
    const time = await getBuildTime();
    console.log('Это сообщение появится в терминале, а не в браузере');
    return (
        <div>
            <h1>Server Component</h1>
            <p>Время на сервере: {time}</p>
        </div>
    );
}