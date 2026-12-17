/*
    You are given an array prices where prices[i] is the price of a given stock on the ith day.

    You want to maximize your profit by choosing a single day 
    to buy one stock and choosing a different day in the future to sell that stock. 
    Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.

    Example 1:

    Input: prices = [7, 1, 5, 3, 6, 4]
    Output: 5
    Explanation:
    Buy on day 2 (price = 1) and sell on day 5 (price = 6),
    profit = 6 - 1 = 5.
    Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.

    Example 2:

    Input: prices = [7, 6, 4, 3, 1]
    Output: 0
    Explanation:
    In this case, no transactions are done and the max profit = 0.

    constraints
    1 <= prices.length <= 10^5
    0 <= prices[i] <= 10^4
*/

/*
    My interview thought process

    Is the array sorted ?
    Can i assume that the array doesn't contains negative numbers ?
    Is time complexity more important than space complexity ?

    Main goal
    The main goal is to buy at lowest which means select the smallest number in the array and sell to the highest 
    which means select the greatest number in the array and substrack to find the best profit and return the profit.
    If we don't find a good profit we return 0.

    Naive or Brute force solution
    I use nested loop first to compare i and j to find the smallest number, second find the greatest number and third
    substrack to find the best profit and return it otherwise we return 0.
    While this solution approach works for small sets, the nested loop creates a quadratic growth curve 0(n^2).

    Optimal solution
    I use Math max to find the maximum profit and updating the buy price only if the current price is greater. This
    solution provide better time efficiency with na symptotic Big O of O(n) and space complexity of O(1).
*/

const prices = [7, 6, 4, 3, 1];

function bestTimeToBuy(prices) {
    let buyPrice = prices[0];
    let profit = 0;

    for(let i = 1; i < prices.length; i++) {
        if(prices[i] < buyPrice) {
            buyPrice = prices[i];
        }
        profit = Math.max(profit, prices[i] - buyPrice);
    }
    return profit;
}

console.log(bestTimeToBuy(prices))