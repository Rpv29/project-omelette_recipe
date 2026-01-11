import "./section5.css"
export default function Section5(){
    return(<div>
        <h3>Nutrition</h3>

        <p>The table below showa nutritional values per serving without 
            the additional fillings.
        </p>

        <table cellPadding={10} cellSpacing={10}>
            <td className="left">
                <tr>Calories </tr>
                <tr>Carbs</tr>
                <tr>Protein</tr>
                <tr>Fat</tr>
            </td>

            <td className="right">
                <tr>277kcal</tr>
                <tr>0g</tr>
                <tr>20g</tr>
                <tr>22g</tr>
            </td>
        </table>
    </div>)
}