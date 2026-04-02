package main

import (
	"fmt"
	"strings"

	"github.com/shopspring/decimal"
)

const (
	Satang = "สตางค์"
	Baht   = "บาท"
	Et     = "เอ็ด"
	Yi     = "ยี่"
	Tuan   = "ถ้วน"
	Lob    = "ลบ"
)

var digitsText = []string{
	"ศูนย์",
	"หนึ่ง",
	"สอง",
	"สาม",
	"สี่",
	"ห้า",
	"หก",
	"เจ็ด",
	"แปด",
	"เก้า",
}

var positionsText = []string{
	"",
	"สิบ",
	"ร้อย",
	"พัน",
	"หมื่น",
	"แสน",
	"ล้าน",
}

var (
	tenDecimal     = decimal.NewFromInt(10)
	millionDecimal = decimal.NewFromInt(1_000_000)
)

func extractDigits(amount decimal.Decimal) []int {
	parts := make([]int, 0, 6)
	for amount.IsPositive() {
		// Extract the last digit
		digit := int(amount.Mod(tenDecimal).IntPart())
		// Prepend the digit to the parts slice
		parts = append(parts, digit)
		// Remove the last digit from the amount
		amount = amount.Div(tenDecimal).Truncate(0)
	}
	return parts
}

func writeDigit(builder *strings.Builder, digit, position, digitCount int) {
	switch {
	// หลักสิบที่มีเลข 1 จะใช้ "สิบ" เช่น 10 → สิบ, 11 → สิบเอ็ด ไม่ใช่ "หนึ่งสิบ" หรือ "หนึ่งสิบเอ็ด"
	case position == 1 && digit == 1:
		builder.WriteString(positionsText[1])
	// หลักสิบที่มีเลข 2 จะใช้ "ยี่" เช่น 20 → ยี่สิบ, 22 → ยี่สิบสอง
	case position == 1 && digit == 2:
		builder.WriteString(Yi)
		builder.WriteString(positionsText[1])
	// หลักสิบปรกติ
	case position == 1:
		builder.WriteString(digitsText[digit])
		builder.WriteString(positionsText[1])
	// เอ็ดในหลักหน่วยเมื่อมีตัวเลขมากกว่าหนึ่งหลัก เช่น 21 → ยี่สิบเอ็ด, 101 → หนึ่งร้อยเอ็ด
	case position == 0 && digit == 1 && digitCount > 1:
		builder.WriteString(Et)
	// หน่วย, ร้อย, พัน, หมื่น, แสน => "", "ร้อย", "พัน", "หมื่น", "แสน"
	default:
		builder.WriteString(digitsText[digit])
		if position > 0 {
			builder.WriteString(positionsText[position])
		}
	}
}

// amount < 1,000,000
func underMillion(amount decimal.Decimal) string {
	if amount.IsZero() {
		return ""
	}

	parts := extractDigits(amount)
	var result strings.Builder
	for position := len(parts) - 1; position >= 0; position-- {
		digit := parts[position]
		if digit == 0 {
			continue
		}
		writeDigit(&result, digit, position, len(parts))
	}
	return result.String()
}

// Convert the integer part of the amount to Thai text, handling millions and above
func convertIntegerPart(amount decimal.Decimal) string {
	if amount.LessThan(millionDecimal) {
		return underMillion(amount)
	}

	// For amounts 1 million and above, we need to handle the "ล้าน" position
	higher := amount.Div(millionDecimal).Truncate(0)
	remainder := amount.Mod(millionDecimal)

	var result strings.Builder
	result.WriteString(convertIntegerPart(higher))
	result.WriteString(positionsText[6])
	if !remainder.IsZero() {
		result.WriteString(underMillion(remainder))
	}

	return result.String()
}

func splitBahtSatang(amount decimal.Decimal) (decimal.Decimal, decimal.Decimal) {
	baht := amount.Truncate(0)
	satang := amount.Sub(baht).Shift(2)
	return baht, satang
}

func ToBahtText(amount decimal.Decimal) string {
	amount = amount.Round(2)

	if amount.IsZero() {
		return digitsText[0] + Baht + Tuan
	}

	// Replace negative sign with "ลบ" and convert the absolute value
	if amount.IsNegative() {
		return Lob + ToBahtText(amount.Abs())
	}

	// Split the amount into baht and satang
	baht, satang := splitBahtSatang(amount)

	if baht.IsZero() {
		return underMillion(satang) + Satang
	}

	var result strings.Builder
	result.WriteString(convertIntegerPart(baht))
	result.WriteString(Baht)

	// If there are no satang, add "ถ้วน" at the end
	if satang.IsZero() {
		result.WriteString(Tuan)
		return result.String()
	}

	result.WriteString(underMillion(satang))
	result.WriteString(Satang)
	return result.String()
}

func main() {
	inputs := []decimal.Decimal{
		decimal.RequireFromString("1234"),
		decimal.RequireFromString("33333.75"),
	}
	for _, input := range inputs {
		fmt.Printf("%s → %s\n", input.String(), ToBahtText(input))
	}
}
