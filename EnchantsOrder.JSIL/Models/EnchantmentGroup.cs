using EnchantsOrder.Common;
using EnchantsOrder.JSIL.Common;
using EnchantsOrder.Models;

namespace EnchantsOrder.JSIL.Models
{
    internal sealed class EnchantmentGroup(IEnchantment[] enchantments) : IEnchantment
    {
        /// <inheritdoc/>
        public uint Level => enchantments[0].Level;
        /// <inheritdoc/>
        public uint Weight => enchantments[0].Weight;

        /// <inheritdoc/>
        public string Name => string.Join("/", enchantments.OfType<IEnchantment>().Select(x => x.Name));

        /// <inheritdoc/>
        public ulong Experience => enchantments[0].Experience;

        /// <inheritdoc/>
        public override string ToString() => Name + Level.GetRomanNumber();

        /// <inheritdoc/>
        public int CompareTo(IEnchantment? other)
        {
            if (other is null) { return 1; }
            int value = Experience.CompareTo(other.Experience);
            if (value == 0)
            {
                value = Level.CompareTo(other.Level);
                if (value == 0)
                {
                    value = string.Compare(Name, other.Name);
                }
            }
            return value;
        }
    }
}
