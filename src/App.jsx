import './App.css';
import calculateSoldProducts from './helpers/calculateSoldProducts.js';
import {bestSellingTv, inventory} from './constants/inventory.js';
import showAssignmentPartOneInConsole from './constants/showAssignmentPartOneInConsole.js';
import showAssignmentPartTwoInConsole from './constants/showAssignmentPartTwoInConsole.js';
import calculateInitStock from './helpers/calculateInitStock.js';
import calculateProductsToSell from './helpers/calculateProductsToSell.js';
import generateProductName from './helpers/generateProductName.js';
import generateProductPrice from './helpers/generateProductPrice.js';
import generateAvailableScreenSizes from './helpers/generateAvailableScreenSizes.js';
import check from './assets/check.png';
import minus from './assets/minus.png';
import {sortBestSellers, sortSport, sortCheapest, sortScreenSize} from "./helpers/sortProducts.js";

function App() {
    // oefenbestand deel 1 - opdrachten 1a tot en met 1e - voor console.log
    showAssignmentPartOneInConsole();
    // oefenbestand deel 2 - opdrachten 1a tot en met 1f - voor console.log
    showAssignmentPartTwoInConsole();


    return (

        <main className="main-container">
            <h1>Tech it easy dashboard</h1>
            <section className="outer-container">
                <h2>Verkoopoverzicht</h2>
                <div className="dashboard-container">
                    <article className="dashboard-item item-sold">
                        <h3>Aantal verkochte producten</h3>
                        {/*deel 1 - opdracht 1b*/}
                        <h2>{calculateSoldProducts(inventory)}</h2>
                    </article>
                    <article className="dashboard-item item-initial">
                        <h3>Aantal ingekochte producten</h3>
                        {/*deel 1 - opdracht 1d*/}
                        <h2>{calculateInitStock(inventory)}</h2>
                    </article>
                    <article className="dashboard-item item-to-sell">
                        <h3>Aantal te verkopen producten</h3>
                        {/*deel 1 - opdracht 1e*/}
                        <h2>{calculateProductsToSell(inventory)}</h2>
                    </article>
                </div>
            </section>
            {/*deel 1 - opdracht 2d*/}
            <section className="outer-container">
                <h2>Best verkochte tv</h2>
                <article className="product-best-seller">
                <span className="product-image">
                    <img src={bestSellingTv.sourceImg} alt="Afbeelding van product"/>
                </span>
                    <div className="product-info">
                        <h3>{generateProductName(bestSellingTv)}</h3>
                        <p className="product-price">{generateProductPrice(bestSellingTv)}</p>
                        <p className="product-size">{generateAvailableScreenSizes(bestSellingTv)}</p>
                        {/*deel 1 - opdracht 2e*/}
                        <ul className="product-options">
                            <li><img src={check} alt="Icoon: check" className="icon"/>Wi-Fi</li>
                            <li><img src={minus} alt="Icoon: minus" className="icon"/>speech</li>
                            <li><img src={check} alt="Icoon: check" className="icon"/>HDR</li>
                            <li><img src={check} alt="Icoon: check" className="icon"/>BlueTooth</li>
                            <li><img src={minus} alt="Icoon: minus" className="icon"/>ambiLight</li>
                        </ul>
                    </div>
                </article>
            </section>
            <section className="outer-container">
                <h2>Alle tv merken</h2>
                <div className="dashboard-item item-available">
                    {/*deel 2 - opdracht 2a*/}
                    <ul>
                        {inventory.map((tv) => {
                            return <li key={`${tv.type}-${tv.brand}`}>{tv.brand}</li>
                        })}
                    </ul>
                </div>
            </section>

            <section className="outer-container">
                <h2>Alle TVs</h2>
                {/*/!*deel 1 - opdracht 2f*!/*/}
                <div className="filter-buttons">
                    {/*    <button type="button" onClick={() => console.log("--- deel 1 - opdracht 2f --- \nMeest verkocht eerst")}>*/}
                    {/*        Meest verkocht eerst*/}
                    {/*    </button>*/}
                    {/*    <button type="button" onClick={() => console.log("--- deel 1 - opdracht 2f --- \nGoedkoopste eerst")}>*/}
                    {/*        Goedkoopste eerst*/}
                    {/*    </button>*/}
                    {/*    <button type="button" onClick={() => console.log("--- deel 1 - opdracht 2f --- \nMeest geschikt voor sport eerst")}>*/}
                    {/*        Meest geschikt voor sport eerst*/}
                    {/*    </button>*/}
                    {/*deel 2 - opdracht 3*/}
                    <button type="button" onClick={sortBestSellers}>
                        Meest verkocht eerst
                    </button>
                    <button type="button" onClick={sortCheapest}>
                        Goedkoopste eerst
                    </button>
                    <button type="button" onClick={sortSport}>
                        Meest geschikt voor sport eerst
                    </button>
                    {/*deel 2 - bonus opdracht 1*/}
                    <button type="button" onClick={sortScreenSize}>
                        Grootste TVs eerst
                    </button>
                </div>
                {inventory.map((tv) => {
                    return (
                        <article className="products" key={`${tv.type}-${tv.brand}`}>
                            {/*deel 2 - bonus opdracht 2*/}
                            {tv.originalStock - tv.sold === 0 && <p className="product-sold-out">Uitverkocht</p>}
                            <span className="product-image">
                                <img src={tv.sourceImg} alt="Afbeelding van het product"/>
                            </span>
                            <div className="product-info">
                                <h3>{generateProductName(tv)}</h3>
                                <p className="product-price">{generateProductPrice(tv)}</p>
                                <p>{generateAvailableScreenSizes(tv)}</p>
                                <ul className="product-options">
                                    {tv.options.map((option) => {
                                        if (option.applicable === true) {
                                            return <li key={`${tv.type}-${option.name}`}>
                                                <img src={check} alt="Icoon: check" className="icon"/>
                                                {option.name}
                                            </li>
                                        } else {
                                            return <li key={`${tv.type}-${option.name}`}>
                                                <img src={minus} alt="Icoon: minus" className="icon"/>
                                                {option.name}
                                            </li>
                                        }
                                    })}
                                </ul>
                            </div>
                        </article>
                    )
                })}
            </section>
        </main>
    )
}

export default App
