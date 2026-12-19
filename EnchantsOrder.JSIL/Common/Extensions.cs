using JSIL.Meta;

namespace EnchantsOrder.JSIL.Common
{
    internal static class Extensions
    {
        /// <summary>
        /// Converts the specified integer to its Roman numeral representation.
        /// </summary>
        /// <param name="num">The integer to convert. Must be a positive number.</param>
        /// <param name="maxValue">The maximum value for which a Roman numeral will be generated. If <paramref name="num"/> exceeds this value,
        /// the method returns the string representation of <paramref name="num"/> instead. The default is 2000.</param>
        /// <returns>A string containing the Roman numeral representation of <paramref name="num"/> if it is less than or equal
        /// to  <paramref name="maxValue"/>; otherwise, the string representation of <paramref name="num"/>.</returns>
        [JSReplacement("JSIL.GetAssembly('EnchantsOrder').EnchantsOrder.Common.Extensions.GetRomanNumber($num, $maxValue)")]
        public static extern string GetRomanNumber(this uint num, uint maxValue = 2000);
    }
}
