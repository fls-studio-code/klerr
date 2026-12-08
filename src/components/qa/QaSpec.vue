<script setup>
import { MSG, PRODUCTS, formatBani } from '../../qa/model.js'
</script>

<template>
  <article class="qa-doc">
    <h1>Specificație</h1>
    <p class="qa-lead">
      Specificația este sursa rezultatului așteptat. Contul standard_user urmează regulile de mai jos.
      Prețurile sunt în lei moldovenești (MDL), cu două zecimale. Nu se adaugă taxe și nici cost de livrare.
    </p>

    <h2>1. Autentificare</h2>
    <ul class="qa-rules">
      <li><strong>1.1</strong> Pagina de autentificare arată două conturi, scrise exact cu litere mici: <code>standard_user</code> / <code>parola123</code> și <code>buggy_user</code> / <code>parola123</code>. <code>standard_user</code> este referința.</li>
      <li><strong>1.2</strong> Ambele câmpuri sunt obligatorii. Dacă lipsește utilizatorul sau parola, apare mesajul „{{ MSG.loginMissing }}” și lista de produse nu se deschide.</li>
      <li><strong>1.3</strong> Dacă perechea utilizator / parolă nu este una dintre cele două, apare „{{ MSG.loginBad }}” și lista de produse nu se deschide.</li>
      <li><strong>1.4</strong> După o autentificare reușită se deschide lista de produse. Numele contului este vizibil în antet.</li>
      <li><strong>1.5</strong> „Ieșire” închide sesiunea, golește coșul și duce la pagina de autentificare.</li>
      <li><strong>1.6</strong> La reîmprospătarea paginii, utilizatorul rămâne autentificat, iar coșul păstrează aceleași produse și aceleași cantități.</li>
    </ul>

    <h2>2. Catalog</h2>
    <ul class="qa-rules">
      <li><strong>2.1</strong> Titlul listei este „{{ MSG.catalogTitle }}”.</li>
      <li>
        <strong>2.2</strong> Lista conține exact aceste produse și prețuri:
        <table>
          <thead>
            <tr><th>Produs</th><th>Preț</th></tr>
          </thead>
          <tbody>
            <tr v-for="product in PRODUCTS" :key="product.id">
              <td>{{ product.name }}</td>
              <td>{{ formatBani(product.bani) }}</td>
            </tr>
          </tbody>
        </table>
      </li>
      <li><strong>2.3</strong> Fiecare produs are propria imagine, diferită de a celorlalte, aceeași în listă și pe pagina de detaliu.</li>
      <li><strong>2.4</strong> Numele produselor, butoanele și titlurile sunt scrise corect în limba română.</li>
      <li><strong>2.5</strong> Click pe nume sau pe imagine deschide pagina de detaliu a aceluiași produs: același nume, același preț, aceeași imagine.</li>
      <li><strong>2.6</strong> „Înapoi la produse” de pe pagina de detaliu duce la listă.</li>
      <li><strong>2.7</strong> Butonul „Adaugă în coș” stă în cardul produsului, aliniat la fel ca la celelalte carduri, și nu iese din card.</li>
    </ul>

    <h2>3. Coș</h2>
    <ul class="qa-rules">
      <li><strong>3.1</strong> „Adaugă în coș” adaugă exact produsul pe care s-a apăsat, în cantitate 1. Dacă produsul este deja în coș, cantitatea lui crește cu 1.</li>
      <li><strong>3.2</strong> Cantitatea unui produs este între 1 și 5 inclusiv. „+” nu trece de 5. „−” nu trece sub 1. Ca să scoți produsul folosești „Șterge”.</li>
      <li><strong>3.3</strong> „Șterge” elimină produsul din coș, oricare ar fi el.</li>
      <li>
        <strong>3.4</strong> Subtotalul liniei este preț × cantitate, afișat cu două zecimale. Rotunjirea este matematică, la ban (de la 5 în sus).
        Exemple: 19.90 × 3 = 59.70; 19.90 × 4 = 79.60; 12.50 × 4 = 50.00; 12.50 × 5 = 62.50.
      </li>
      <li><strong>3.5</strong> Totalul de plată este suma subtotalurilor. Fără taxe și fără transport.</li>
      <li><strong>3.6</strong> Badge-ul de lângă „Coș” arată suma cantităților. Se actualizează imediat la adăugare, la „+”, la „−” și la „Șterge”. Dacă suma este 0, badge-ul nu se afișează.</li>
      <li><strong>3.7</strong> „Continuă cumpărăturile” duce la lista de produse.</li>
      <li><strong>3.8</strong> Dacă coșul este gol, se vede textul „{{ MSG.emptyCart }}” și butonul „Finalizează comanda” este inactiv.</li>
    </ul>

    <h2>4. Comandă</h2>
    <ul class="qa-rules">
      <li><strong>4.1</strong> Câmpurile Nume complet, Telefon, Email și Adresă sunt obligatorii.</li>
      <li><strong>4.2</strong> Numele are cel puțin 3 caractere și conține un spațiu. Dacă nu, mesajul este „{{ MSG.name }}”.</li>
      <li><strong>4.3</strong> Telefonul este fie exact 9 cifre care încep cu 0 (valid: <code>069123456</code>; invalid: <code>06912345</code>), fie <code>+373</code> urmat de exact 8 cifre (valid: <code>+37369123456</code>). Fără spații în număr. Dacă telefonul lipsește: „{{ MSG.phoneMissing }}”. Dacă forma este greșită: „{{ MSG.phoneBad }}”.</li>
      <li><strong>4.4</strong> Emailul are exact un @, cel puțin un caracter înainte de @, un punct în domeniu și cel puțin 2 caractere după ultimul punct. Valid: <code>elev@impact.md</code>. Invalid: <code>elev@impact</code>, <code>elevimpact.md</code>, <code>elev@impact.c</code>. Mesaj: „{{ MSG.emailBad }}”.</li>
      <li><strong>4.5</strong> Adresa are cel puțin 8 caractere. Mesaj: „{{ MSG.address }}”.</li>
      <li><strong>4.6</strong> Dacă un câmp este invalid, comanda nu se trimite. Rămâi pe formular, mesajul apare lângă câmp, iar valorile deja scrise nu se șterg.</li>
      <li><strong>4.7</strong> După o comandă validă se deschide confirmarea cu numărul <code>QA-1001</code>, <code>QA-1002</code> și așa mai departe, lista produselor comandate, totalul egal cu totalul din coș și textul „{{ MSG.orderOk }}”.</li>
      <li><strong>4.8</strong> După confirmare coșul este gol și badge-ul nu se mai afișează.</li>
    </ul>
  </article>
</template>
