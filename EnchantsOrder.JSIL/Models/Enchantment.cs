using EnchantsOrder.JSIL.Common;
using EnchantsOrder.Models;
using JSIL.Meta;

namespace EnchantsOrder.JSIL.Models
{
    internal sealed class Enchantment(string name, object token) : IEnchantment
    {
        /// <inheritdoc/>
        public uint Level
        {
            get
            {
                return levelMax(token);
                [JSReplacement("$token.levelMax")]
                static extern uint levelMax(object token);
            }
        }

        /// <inheritdoc/>
        public uint Weight
        {
            get
            {
                return weight(token);
                [JSReplacement("$token.weight")]
                static extern uint weight(object token);
            }
        }

        public bool Hidden
        {
            get
            {
                return hidden(token);
                [JSReplacement("$token.hidden")]
                static extern bool hidden(object token);
            }
        }

        /// <inheritdoc/>
        public string Name => name;

        public object[] Items
        {
            get
            {
                return items(token);
                [JSReplacement("$token.items")]
                static extern object[] items(object token);
            }
        }

        public object[]? Incompatible
        {
            get
            {
                return incompatible(token);
                [JSReplacement("$token.incompatible || null")]
                static extern object[] incompatible(object token);
            }
        }

        /// <inheritdoc/>
        public ulong Experience => (ulong)Level * Weight;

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
