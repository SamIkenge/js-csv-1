console.log('utilisation de la fonction fetch() pour lire un fichier .CSV');

async function getData() {
    try{
        let response = await fetch('test.csv');
        let data = await response.text();

        table = data.split('\n').slice(1);

        console.log(table);

        table.forEach(ligne =>{
            let colonnes = ligne.split(',');
            let annee = colonnes[0];
            let temp = colonnes[1];
            console.log(annee,temp);
        });
    }
    catch(e){
        console.log('Erreur : ');
        console.log(e);
    }
}

getData();

