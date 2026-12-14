export class day02 {
  public static printResult = () => {
    let result = '<br />Day 2<br/>';
    const input = 'yygoyovgyovyorrrorvovyvrogvrroorrvvvoorgrorrrgyrryovyyovrygrooyvoroovyroyoovyvoovvrroyvrvyggrroyvyorvoyrvgrrvvrorroryrvorvovyyrgyorryovyvvryggyovvyvovvrvovovrgvrvgovoyrrrrrvovrgvyyogogorvvgrrvoyoyrvryyvyrroyvgvrvvvvrororrrryyrvvovyooooroygvrvrorvrvrvoogrryggovogvygrvvrgvoorvgyyyrgryvvovrgvoorrvgrgyvyvvovoroororvgorrgvgyorgovvovrovorvroovrgvyovorogvovrrovorvyoooorogoygvvvvvgvyrogovgyovgrrrgyvrrgovrrorogrrorvyrvoyovorvygroyrorrgyyyrogryvyvvrovgvorvggvoovgroooyrrvyggygoryroyvorrvyovorrovyvovogyvrrvyoorgovoyggygvgrrgrvrrorvrggyvovoyvyyryoyoovyryrvyorgrrrvvrvrvvoyyvrvvgoyvvoovrvvvvgvyvyovgvrooyoogvgoogvyoorvrvrgvrvorogovvvrogvvoyggvygroooyrrrgyrrooryoovrvoyggrygyoorgyyrvrrrvvogoroyovorgryrroorrooogvrogyyryrorrgrrvogoyooroogyroorvryrggoovorrvygvvrgogooryrvvrvrgggyovrggyooovrgoggrvoyooggrvoorvygyrryvrgoryooorvgrgogovgrvyyooogrorgoyoyyyryryvvyyvrrrogvygrrrvvrgvoorgrrrygvvroroovovryrgoryrgrrvoyvgvgvorovorvvyvgrryrrryoyvyoorrorogyovyovrrrgryvrrrroorvogvvvyvggovyyvro';
    const testInput = 'roygbv';
    let inputArray = input.split('');
    // inputArray = testInput.split('');

    const colourOrder = 'roygbv';

    let currentStep = 'r';
    let stepsWalked = 0;
    for (let index = 0; index < inputArray.length; index++) {
      const stepName = inputArray[index];
      
      let currentStepIndex = colourOrder.indexOf(currentStep);
      let nextStepIndex = colourOrder.indexOf(stepName);

      let stepDistance = nextStepIndex - currentStepIndex;
      if (stepDistance < 1) {
        stepDistance += colourOrder.length;
      }
      // result += stepDistance;
      // result += '<br />';

      currentStep = stepName;
      stepsWalked += stepDistance;
    }

    result += 'Result: ';
    result += stepsWalked;
    result += '<br />';

    currentStep = 'r';
    stepsWalked = 0;

    let longestPossibleStep = 6;
    let shouldBreak = false;
    while (!shouldBreak) {
      if (longestPossibleStep == 0) {
        shouldBreak = true;
      }
      let currentStepIndex = colourOrder.indexOf(currentStep);
      let potentialNextStep = colourOrder[(currentStepIndex + longestPossibleStep) % 6];
      if (inputArray.indexOf(potentialNextStep) > -1) {
        stepsWalked += longestPossibleStep;
        inputArray.splice(inputArray.indexOf(potentialNextStep), 1);
        // result += 'stepped ' + longestPossibleStep + ' to ' + potentialNextStep;
        currentStep = potentialNextStep;
        longestPossibleStep = 6;
      }
      else {
        // result += 'no ' + potentialNextStep;
        // result += '<br />';
        longestPossibleStep--;
      }
    }

    result += 'Result: ';
    result += stepsWalked;
    result += '<br />';
    
    document.writeln(result);
    console.log('Printed day 2');
  }
}